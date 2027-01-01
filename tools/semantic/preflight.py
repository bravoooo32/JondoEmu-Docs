"""Small real compiler smoke test; GH runner executes it before indexing JondoEmu."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from build_and_capture import read_captures, dump, HERE

def main():
    out=Path(sys.argv[1]).resolve();out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="jondo-audit-smoke-") as tmp:
        root=Path(tmp).resolve()
        (root/"Smoke.csproj").write_text("""<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <DefineConstants>$(DefineConstants);JONDO_AUDIT_SMOKE</DefineConstants>
    <OutputType>Exe</OutputType>
  </PropertyGroup>
</Project>""",encoding="utf-8")
        (root/"Program.cs").write_text("""using System.Text.RegularExpressions;
#if !JONDO_AUDIT_SMOKE
#error compiler defines lost
#endif
Console.WriteLine(Smoke.Pattern().IsMatch("ok"));
internal static partial class Smoke
{
    [GeneratedRegex("ok")]
    internal static partial Regex Pattern();
}
""",encoding="utf-8")
        with (out/"preflight.log").open("w",encoding="utf-8") as log:
            def run(args):
                subprocess.run(args,cwd=root,stdout=log,stderr=subprocess.STDOUT,check=True,timeout=240)
            run(["git","init","-q"])
            run(["git","add","Smoke.csproj","Program.cs"])
            run(["git","-c","user.name=Audit Fixture","-c","user.email=audit@example.invalid","commit","-qm","fixture"])
            run(["dotnet","build","Smoke.csproj","-c","Debug","--nologo","-p:ProvideCommandLineArgs=true",
                 "-p:EmitCompilerGeneratedFiles=true",f"-p:CustomAfterMicrosoftCommonTargets={HERE/'JondoAuditCapture.targets'}"])
            records,failures=read_captures(root,{"Smoke.csproj"})
            if failures or set(records)!={"Smoke.csproj"}:
                raise RuntimeError(f"No valid compiler capture: {failures}")
            smoke=records["Smoke.csproj"]
            if not smoke["generatedSources"]:
                raise RuntimeError("No compiler-emitted generator sources")
            sha=subprocess.check_output(["git","rev-parse","HEAD"],cwd=root,text=True).strip()
            inputs=root/"inputs.json"
            dump(inputs,{"commit":sha,"profile":"default","projects":[smoke],"failed":[]})
            results=root/"results"
            run(["dotnet","run","--project",str(HERE/"SemanticIndex.csproj"),"--",str(root),str(results),str(inputs)])
            m=json.loads((results/"semantic-manifest.json").read_text())
            if len(m["projects"])!=1 or m["workspaceDiagnostics"] or m["failed"]:
                raise RuntimeError(f"Reconstruction failed: {m}")
            p=m["projects"][0]
            if p["diagnosticErrors"] or not p["resolvedCalls"]:
                raise RuntimeError(f"Smoke reconstructed diagnostics: {p}")
            dump(out/"preflight.json",{"status":"passed","compilerSources":p["compilerSources"],
                 "generatedSources":p["generatedSources"],"resolvedCalls":p["resolvedCalls"],"errors":p["diagnosticErrors"],
                 "note":"fixture only; not a JondoEmu build or runtime test"})
    print("Compiler capture + generator + reconstructed compilation smoke test passed")
if __name__=="__main__":
    main()
