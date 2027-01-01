# V214 — Dependency explorer / Cartographie des dépendances

## Version publiée V213 vérifiée
Documentation commit `92b5bb8d8d99bec7d7eb9ea1b097c3d97698531a`. 40/40 HTTP 200, 40/40 bytes identical to the V213 overlay. This is a live resource check, not an independent AI speed/billing benchmark.

## Contenu V214
Source commit `41ae9815d52d44d9ccd346810010acb5da96aea5`. Reuse of the existing reconstructed Roslyn index, default profile, 29 projects. No fresh compiler run.
- 51,696 source-located Method symbols (includes generated code, tests, overloads and project instances; not unique gameplay methods).
- 135,005 distinct method-to-method call-like site relationships: 119,983 source-resolved; 15,022 assembly/documentation-ID joined.
- 3,188 lexical SQL occurrences across 324 candidate names (not verified schema). 1,526 methods with enclosed SQL candidates, 235 with JSON candidates.
- 7,828 mapped test symbols; 10 focused topic maps, 28 root method entries, bounded reverse test lookup (two hops).
- Exact-name lookup, overload selection, incoming/outgoing, source/callsite links, SQL candidate index, FR/EN/ES UI; local or HTTPS Python CLI.

## Integrity audit
All 135,005 incoming/outgoing relationships match, all 51,696 name entries match method records, source location bounds checked in 3,187 files. Five specific callsites verified in code:
- ComposeDungeonRoom → RoomRoster (892)
- InteractiveActionHandler.UseAsync → BinHandler.OpenAsync (453)
- CompleteMovementAsync → TryGetCellTrigger (294)
- ExitForReply → WayOut (596)
- MoveItemAsync → SaveItemPosition (262)

Actual JS tested in a simulated DOM (language, name, topic, SQL, unknown result, back). Full browser rendering and V214 deployment pending.

## Context retrieval
Ten topic roots, raw shard median 24,354 tokens; one exact node through CLI limited to 10 entries per relation/candidate list median 690 tokens. Topic record median 3,059.5. Tiktoken o200k_base. Raw shards deliberately contain other nodes; filtered results truncate lists. This is **retrieval volume, not equivalent full evidence, billed AI tokens or end-to-end speed**. V213 benchmark remains historical.

## Limitations
Input compilation had 1,021 error diagnostics and 1,112 unresolved calls. No claim of full semantic or runtime coverage. Builds 3.8, dynamic dispatch, reflection and external libraries not mapped exhaustively. Non-method edges excluded; same-line duplicate callsites collapse. Two V213 anchors are fields/type declarations outside the method scope; displayed as unmatched. JSON/data and SQL candidates are lexical; test reachability is not execution. No new C# tests or game runtime, no code changes.

## Reproduce
```sh
python tests/check-impact-v214.py /path/to/JondoEmu
node tests/test-impact-ui-v214.js
python tools/impact-v214.py RoomRoster
python tools/impact-v214.py --topic dungeon-archmonster
python tools/impact-v214.py --table CharacterItems
```
For rebuilding the graph, `tools/build-impact-v214.py` requires the original knowledge.sqlite and V213 routes-v213.json at the pinned commit. For token measurements install tiktoken 0.14.0 and run `python tests/benchmark-impact-v214.py`.
