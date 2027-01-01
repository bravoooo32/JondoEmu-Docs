"""Offline regression tests for capture metadata and reporting."""
import json
from pathlib import Path
import tempfile
import unittest
from build_and_capture import read_captures, BASELINE, dump
from summarize import summarize

class AuditTests(unittest.TestCase):
    def write_capture(self, root, name="obj/a", args="/target:exe"):
        d=root/name/"jondo-docs-capture"; d.mkdir(parents=True)
        generated=root/name/"generated"; generated.mkdir()
        (generated/"Generated.g.cs").write_text("class G {}")
        (d/"metadata.txt").write_text(f"project={root/'A.csproj'}\nassembly=A\nframework=net10.0\nconfiguration=Debug\ngenerated={generated}\nrid=\n")
        (d/"csc-args.txt").write_text(args+"\n")
        (d/"sources.txt").write_text(str(root/"A.cs")+"\n")
        (d/"references.txt").write_text(str(root/"ref.dll")+"\n")

    def test_capture_and_ambiguity(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            self.write_capture(root)
            rec,failed=read_captures(root,{"A.csproj"})
            self.assertEqual(list(rec),["A.csproj"])
            self.assertFalse(failed)
            self.assertEqual(len(rec["A.csproj"]["generatedSources"]),1)
            self.write_capture(root,name="obj/b",args="/target:library")
            rec,failed=read_captures(root,{"A.csproj"})
            self.assertFalse(rec)
            self.assertIn("A.csproj",failed)

    def test_no_capture_not_zero_errors(self):
        with tempfile.TemporaryDirectory() as td:
            r=summarize(Path(td))
            self.assertIsNone(r["diagnostic_errors"])
            self.assertIsNone(r["calls"]["rate"])
            self.assertFalse(r["ready_for_manual_review"])
            self.assertEqual(r["eligible_projects"],43)
            self.assertEqual(len(r["not_indexed"]),43)

    def test_partial_same_project_comparison(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)
            old=next(x for x in BASELINE["projects"] if x["errors"]>0)
            project={"project":old["project"],"resolvedCalls":99,"unresolvedCalls":1,"diagnosticErrors":1,"files":old["files"]}
            dump(p/"semantic-manifest.json",{"sha":BASELINE["sha"],"profile":"default","configuration":"Debug","projects":[project]})
            (p/"diagnostics.jsonl").write_text(json.dumps({"severity":"Error","code":"CS0000"})+"\n")
            r=summarize(p)
            self.assertEqual(r["calls"]["rate"],0.99)
            self.assertTrue(r["diagnostics_consistent"])
            self.assertEqual(r["matched_pass1"]["previous_errors"],old["errors"])
            self.assertEqual(r["matched_pass1"]["new_errors"],1)
            self.assertEqual(r["indexed_projects"],1)
            self.assertFalse(r["ready_for_manual_review"])

if __name__=="__main__":
    unittest.main()
