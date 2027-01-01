# V217 — SQL atlas for AI debugging

## Install on V216

1. Extract this ZIP at the root of your existing JondoEmu-Docs repository, not in public/. The base checked was docs commit 4e9bd1323a21f4184ac8995259426755730a6a8a (V216). Replace only included files; do not delete the V216 documentation.
2. In GitHub Desktop inspect, commit and push. The current GitHub Pages workflow publishes public/.
3. Open https://bravoooo32.github.io/JondoEmu-Docs/llms.txt and verify the V217 SQL atlas entry. Test https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/sql-v217/tables/npcspawns.md and the FR/EN/ES route indexes.

## What the AI gets

- 305 table schema cards, one Markdown and one JSON per table; 69 schemas read from the bundled SQLite world.db, 227 additional non-test code DDL schemas, 9 test-only fixtures.
- 3,185 static literal SQL references; 3,059 joined to containing V214 methods at the same source commit. 411 distinct parsed DDL variants (not applied as migrations).
- 48 V216 localized diagnostic cards link into the atlas; 99 links to relevant tables. An exact name gets a direct per-table card, without downloading the catalogue.
- Separate reference files allow deeper inspection when needed. Test snippets are static candidates, not run. Unparsed DDL and unconfirmed reference names are not promoted to confirmed tables.
- Hand-verified lifecycle cautions and parameterized read-only diagnosis examples for NPC placement and monster generation. No world database or game data is shipped.

## Evidence boundaries

Source pinned to 41ae9815d52d44d9ccd346810010acb5da96aea5. Local source ZIP root matches the SHA; archive and nested DB hashes below are reproducibility identifiers, not a cryptographic signature from GitHub.

- Source ZIP SHA256: `8fecb09efd1cd0229f07552fbefd543ddc467d971e33c53db07b0d491bfc9d96`
- Nested world.db SHA256: `a35124595da285758a675a397bc3f9a979179248daefa3c369b34322423cca3a`

SQLite metadata was read in read-only mode. SQL CREATE TABLE constants were parsed in isolation using an in-memory SQLite instance; no server migrations, executable server, or gameplay query was run. Database ownership and effective migrated schema are not inferred from source name alone. Escaped/dynamic or unsupported SQL can be missed; two unparsed declarations are reported. Static string patterns may produce false positives. Check the actual server version, schema, migrations, data loaders and logs before changing data.

## Rebuild and validate

Node 24 (node:sqlite). Extract C# and SQL upstream files to <upstream> with original relative paths, extract world.db from datos/world.zip to <upstream>/world.db, and use your V216 clone as <docs>. The generator does not read gameplay rows. Generate into a separate empty output directory:

```
node tools/build-sql-v217.mjs <upstream> <docs> <overlay>
node tests/validate-sql-v217.mjs <upstream> <docs> <overlay>
```

Validation: see V217-VALIDATION.json. This patch changes documentation and documentation tooling only, not the emulator.
