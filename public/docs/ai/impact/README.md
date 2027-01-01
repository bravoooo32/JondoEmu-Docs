# V214 — dependency maps / cartographie des dépendances / mapa de dependencias

Pinned source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Default protocol build profile only.
Use [manifest.json](manifest.json) for exact schema and coverage. For one of V213's 10 symptoms, fetch the single `topics/<route-id>.json` record. It contains selected roots with calls/callers, 2-hop bounded test candidates and reviewed data/test hints. Full graph optional.

## Exact method / méthode / método
1. Prefer the CLI: `python tools/impact-v214.py RoomRoster` (local repository overlay); `--base https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/` after publication. This returns only an exact method or overload candidates. Use `--id 59824 --limit 10` to select an overload. No guessing.
2. Static HTTP routing: lowercase exact method name; FNV-1a 32-bit over UTF-8 bytes, low 8 bits as two-digit hex. GET `names/<hex>.json`; select exact lowercase key. Then GET `methods/<id//64 as four decimal digits>.json` and extract string key of the chosen id. Parse and filter in code; avoid sending entire shards to an AI context.
3. SQL candidate lookup: `--table CharacterItems` or `sql-index.json` then the named shard. SQL and JSON locations are lexical occurrences, NOT proven runtime data access.
4. Links use `https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/PATH#LNNN`. Verify before editing. IDs are local to this snapshot.

```python
h=2166136261
for b in "RoomRoster".lower().encode():
    h=((h^b)*16777619)&0xffffffff
print(f"{h&255:02x}")
```

Data from a previous reconstructed Roslyn compilation of 29 projects (1,021 diagnostics errors in input). Edges marked `source` are source-resolved; `assembly-joined` are joined by assembly/documentation ID; neither proves runtime invocation. Dynamic dispatch, reflection, alternate profiles, unmapped targets and non-method edges are incomplete/excluded. No new compiler or game tests run; verify tests and actual dependency behavior. Reverse tests are candidates, not pass results.
