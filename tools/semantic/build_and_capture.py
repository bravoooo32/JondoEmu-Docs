"""Build the pinned source in a fresh CI checkout and capture actual Csc inputs.
No compiler stubs, no games/tests run, no upstream source modifications.
Only .NET 10 projects from the previous audit are in scope. Client mods
requiring Dofus/MelonLoader dependency assemblies are reported as excluded.
"""
import json
from pathlib import Path
import subprocess
import sys
import time

HERE = Path(__file__).resolve().parent
BASELINE = json.loads((HERE / "baseline-pass1.json").read_text(encoding="utf-8"))
SHA = BASELINE["sha"]

def dump(path, obj):
    path.write_text(json.dumps(obj, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

def lines(path):
    return [s.strip() for s in path.read_text(encoding="utf-8-sig").splitlines() if s.strip()] if path.is_file() else []

def absolute(base, value):
    p = Path(value)
    return (base / p).resolve() if not p.is_absolute() else p.resolve()

def read_captures(root, expected):
    records, failures = {}, {}
    for meta in sorted(root.rglob("jondo-docs-capture/metadata.txt")):
        project = str(meta.relative_to(root))
        try:
            values = dict(line.split("=", 1) for line in lines(meta))
            project = Path(values["project"]).resolve().relative_to(root).as_posix()
            if project not in expected:
                continue
            if values["framework"] != "net10.0" or values["configuration"] != "Debug":
                raise ValueError("unexpected build configuration")
            args = lines(meta.parent / "csc-args.txt")
            sources = lines(meta.parent / "sources.txt")
            references = lines(meta.parent / "references.txt")
            if not args or not sources or not references:
                raise ValueError("incomplete compiler capture")
            # Avoid silently selecting a different profile or RID if multiple
            # independent compilations were captured for the same project.
            base = (root / project).parent
            generated = absolute(base, values["generated"]) if values.get("generated") else None
            if not generated or not generated.is_relative_to(root):
                raise ValueError("missing or out-of-tree generator output directory")
            generated_files = sorted(str(f.resolve()) for f in generated.rglob("*.cs") if f.is_file()) if generated.exists() else []
            rec = {"project": project, "assembly": values["assembly"], "framework": values["framework"],
                   "configuration": values["configuration"], "rid": values.get("rid", ""),
                   "args": args, "compileSources": sources, "compileReferences": references,
                   "generatedSources": generated_files, "method": "actual-csc-command-line-after-corecompile"}
            if project in records and rec != records[project]:
                raise ValueError("ambiguous multiple compilations; not indexed")
            records[project] = rec
        except (ValueError, KeyError, OSError) as exc:
            failures[project] = str(exc)
    for project in failures:
        records.pop(project, None)
    return records, failures

def main():
    root, out = (Path(arg).resolve() for arg in sys.argv[1:3])
    out.mkdir(parents=True, exist_ok=True)
    sha = subprocess.check_output(["git", "-C", str(root), "rev-parse", "HEAD"], text=True).strip()
    if sha != SHA:
        raise SystemExit(f"Wrong upstream commit: {sha}")
    tracked = set(subprocess.check_output(["git", "-C", str(root), "ls-files"], text=True).splitlines())
    discovered = sorted(p for p in tracked if p.endswith(".csproj"))
    expected = {p["project"] for p in BASELINE["projects"]}
    if not expected.issubset(discovered):
        raise SystemExit("Baseline project list does not match checkout")
    excluded = [{"project": p, "reason": "NET 6 client-mod scope; needs matching external client assemblies"} for p in discovered if p not in expected]
    attempts = []
    # Exclude build outputs from graph anchors by keeping immutable git-tracked paths only.
    flags = ["--configuration", "Debug", "--nologo", "--verbosity", "minimal", "-m:1",
             "-p:EnableWindowsTargeting=true", "-p:ProvideCommandLineArgs=true",
             "-p:EmitCompilerGeneratedFiles=true", "-p:SkipModDeploy=true", "-p:SkipRootDeploy=true",
             f"-p:CustomAfterMicrosoftCommonTargets={HERE / 'JondoAuditCapture.targets'}"]
    start = time.monotonic()
    def attempt(target, timeout):
        name = f"build-{len(attempts):02}.log"
        print(f"BUILD {target}", flush=True)
        try:
            with (out / name).open("w", encoding="utf-8") as log:
                r = subprocess.run(["dotnet", "build", target, *flags], cwd=root,
                                   stdout=log, stderr=subprocess.STDOUT, timeout=timeout)
            status = r.returncode
        except subprocess.TimeoutExpired:
            status = "timeout"
        attempts.append({"target": target, "status": status, "log": name})
        dump(out / "build-results.json", {"sha": sha, "profile": "default", "configuration": "Debug",
              "expected": sorted(expected), "excluded": excluded, "attempts": attempts})
        print(f"BUILD RESULT {target}: {status}", flush=True)
    # First prioritize server + its true project dependencies; then the solution.
    attempt("Jondo.Unity.Server/Jondo.Unity.Server.csproj", 840)
    attempt("Jondo.Unity.sln", 960)
    records, failures = read_captures(root, expected)
    # Retry only missing compiler captures, one project at a time; save time for indexing.
    remaining = sorted(expected - records.keys(), key=lambda p: ("Tests" in p, p))
    for target in remaining:
        if time.monotonic() - start > 1800:
            break
        if target not in records:
            attempt(target, 150)
            records, failures = read_captures(root, expected)
    failed = [{"project": p, "error": failures.get(p, "no successful compiler capture (see build logs)")} for p in sorted(expected - records.keys())]
    inputs = {"commit": sha, "profile": "default", "configuration": "Debug",
              "method": "actual Csc args + compiler-emitted generator sources after a build",
              "projects": [records[p] for p in sorted(records)], "failed": failed, "excluded": excluded}
    dump(out / "compiler-inputs.json", inputs)
    print(f"Captured {len(records)}/{len(expected)} eligible projects; {len(excluded)} excluded")
    if not records:
        raise SystemExit("No usable Csc capture; see uploaded logs")

if __name__ == "__main__":
    main()
