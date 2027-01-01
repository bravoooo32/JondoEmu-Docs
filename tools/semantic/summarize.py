"""Compare the same project sets and report exclusions, not false zeroes."""
from pathlib import Path
import collections
import json
import sys
import os

HERE = Path(__file__).resolve().parent
BASELINE = json.loads((HERE / "baseline-pass1.json").read_text(encoding="utf-8"))

def summarize(out):
    def read(name, default):
        f = out / name
        return json.loads(f.read_text(encoding="utf-8-sig")) if f.exists() else default
    manifest = read("semantic-manifest.json", {})
    inputs = read("compiler-inputs.json", {})
    builds = read("build-results.json", {})
    expected = {p["project"]: p for p in BASELINE["projects"]}
    before214 = {p["project"]: p for p in BASELINE["historicalV214Projects"]}
    projects = {p["project"]: p for p in manifest.get("projects", [])}
    same_commit = manifest.get("sha") == BASELINE["sha"] and manifest.get("profile") == BASELINE["profile"]
    same_configuration = manifest.get("configuration") == "Debug"
    comparable = same_commit and same_configuration
    common = sorted(expected.keys() & projects.keys())
    common214 = sorted(before214.keys() & projects.keys())
    resolved = sum(p["resolvedCalls"] for p in projects.values())
    unresolved = sum(p["unresolvedCalls"] for p in projects.values())
    rates = {"resolved": resolved, "unresolved": unresolved, "rate": resolved/(resolved+unresolved) if resolved+unresolved else None}
    def matched(names, baseline):
        return {"project_count": len(names), "projects": names,
                "previous_errors": sum(baseline[n]["errors"] for n in names) if names and comparable else None,
                "new_errors": sum(projects[n]["diagnosticErrors"] for n in names) if names and comparable else None,
                "previous_unresolved": sum(baseline[n]["unresolvedCalls"] for n in names) if names and comparable else None,
                "new_unresolved": sum(projects[n]["unresolvedCalls"] for n in names) if names and comparable else None,
                "same_tracked_file_count_projects": sum(baseline[n]["files"]==projects[n]["files"] for n in names)}
    counts = collections.Counter()
    if (out/"diagnostics.jsonl").exists():
        with (out/"diagnostics.jsonl").open(encoding="utf-8") as diagnostics:
            for l in diagnostics:
                d=json.loads(l)
                if d["severity"]=="Error":
                    counts[d["code"]] += 1
    errors=sum(p["diagnosticErrors"] for p in projects.values()) if projects else None
    diagnostic_consistent=errors is not None and errors==sum(counts.values())
    result={"scope":"default / Debug / Linux; static reconstruction using actual compiler arguments",
            "expected_commit":BASELINE["sha"], "observed_commit":manifest.get("sha"),
            "same_commit_and_profile":same_commit, "same_configuration":same_configuration,
            "eligible_projects":len(expected), "indexed_projects":len(projects),
            "compiler_capture_count":len(inputs.get("projects",[])),
            "not_indexed":sorted(expected.keys()-projects.keys()), "excluded":inputs.get("excluded",builds.get("excluded",[])),
            "preflight":read("preflight.json",{"status":"not-completed"}), "build_attempts":builds.get("attempts",[]), "capture_failures":inputs.get("failed",[]),
            "index_failures":manifest.get("failed",[]), "input_validation_issues":manifest.get("workspaceDiagnostics",[]),
            "diagnostic_errors":errors,"diagnostics_consistent":diagnostic_consistent,"error_codes":dict(counts),
            "calls":rates,"matched_pass1":matched(common,expected),"matched_v214":matched(common214,before214),
            "per_project":[{"project":p, "old_errors":expected.get(p,{}).get("errors"), **projects[p]} for p in sorted(projects)],
            "runtime_verified":False,"graph_published":False,
            "warning":"Matching project names is necessary but not sufficient for error-count comparability: actual build inputs, generated code and source coverage differ. Static symbol binding is not runtime behavior."}
    result["ready_for_manual_review"]=bool(result["preflight"].get("status")=="passed" and comparable and diagnostic_consistent and set(projects)==set(expected) and not manifest.get("workspaceDiagnostics"))
    return result

def main():
    out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
    r=summarize(out)
    (out/"audit-summary.json").write_text(json.dumps(r,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    a=r["matched_pass1"]; b=r["matched_v214"]; c=r["calls"]
    report=f"""# V215 pass 2 — compiler-backed static audit

- Source: `{r['observed_commit']}`
- Eligible projects indexed: {r['indexed_projects']}/{r['eligible_projects']}
- Compiler captures: {r['compiler_capture_count']}
- Reconstructed diagnostic errors: {r['diagnostic_errors']}
- Resolved / unresolved call-like sites: {c['resolved']} / {c['unresolved']}
- Resolution rate: {c['rate'] if c['rate'] is not None else 'unknown'}
- Pass 1 matching projects: {a['project_count']}; previous errors {a['previous_errors']}; new errors {a['new_errors']}
- V214 matching projects: {b['project_count']}; previous errors {b['previous_errors']}; new errors {b['new_errors']}
- All expected projects captured and inputs validated: {r['ready_for_manual_review']}
- Runtime tests: not executed. No pages deployed.

Read audit-summary.json and build logs. Unindexed and excluded projects must remain visible. Different captured/generated inputs can change diagnostics; these are not guaranteed bug fixes.
"""
    (out/"AUDIT-REPORT.md").write_text(report,encoding="utf-8")
    step=os.environ.get("GITHUB_STEP_SUMMARY")
    if step:
        with open(step,"a",encoding="utf-8") as f:f.write(report)
    print(report)
    # A missing/partial run must not masquerade as an entirely successful audit.
    if not r["ready_for_manual_review"]: return 1
    return 0

if __name__=="__main__":
    sys.exit(main())
