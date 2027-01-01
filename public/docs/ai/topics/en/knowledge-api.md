# Local documentation API

Compact on-demand retrieval from mechanisms and SQLite.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Extract V5 AI bundle and start the local server. It reads documentation indexes only, never game databases. No external Python dependencies.

```bash
python knowledge.py search "spawn" --lang en
python knowledge.py mechanism flow-monster-spawn --lang en --detail summary
python api.py --port 8765
```

Use summary for triage, steps or a single step next, full only if needed. Other routes read SQLite in read-only mode. Search is lexical; relationships are static and bounded. No runtime results, public authentication or MCP server shipped.

```text
GET /v1/meta
GET /v1/search?q=spawn&lang=en
GET /v1/mechanisms/flow-monster-spawn?detail=steps&lang=en
GET /v1/mechanisms/flow-monster-spawn/steps/lazy?lang=en
GET /v1/symbols?q=GetSpawnableMonsterIds
GET /v1/relations?symbol_id=ID
GET /v1/sql?q=MapMobs
GET /v1/messages?q=MapInformationRequest
GET /v1/tests?q=MonsterVetoTests
GET /v1/data?q=groups.json
GET /v1/diagnose?q=Astrub&lang=en
```

Paths and aliases are pinned to the commit; check the real checkout before editing.

## Pinned sources
