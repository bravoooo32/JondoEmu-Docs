# V218 — Effect atlas and custom spell/mod routing

## Install on V217

1. Extract the patch ZIP at the root of your existing JondoEmu-Docs repository, which must already include V216 and V217. Base checked: docs commit 6970cee76c0efc1bbcf476bda7bbdb58253096b5.
2. Replace only included files; preserve existing documentation. In GitHub Desktop inspect, commit and push. The current GitHub Pages workflow publishes public/.
3. Open https://bravoooo32.github.io/JondoEmu-Docs/llms.txt (or GitHub public/llms.txt) and confirm the V218 entry. Test docs/ai/effects-v218/index-fr.md and effects/141.md.

## Contents

- 879 effect cards: 872 IDs from the bundled SQLite Effects table, one additional ID used in spell rows, and six additional code-only IDs. Markdown/JSON cards have exact stable URLs; optional references and numeric spell-ID lists are separate.
- 34,823 rows of SpellLevels checked; 101,653 normal plus 25,647 critical effect row occurrences. These counts include repetitions by grade, delayed effects and client-only rows; they are not cast or game usage counts.
- Reported support exactly follows EffectSupport.Classify: 44 Direct (including code-only declarations), 203 Characteristic, 631 PanelOnly, one NoCatalogueRow. A PanelOnly result does not prove that the engine lacks code: inspect the separate source evidence.
- 1,238 static effect-field/test-symbol reference candidates, 1,189 joined to containing V214 methods at the same pinned source SHA. Dofus2 references are labeled separately from Unity/shared candidates.
- Intent routing in FR, EN, ES; exact ID, 56 symbol shards and optional compact machine catalogue. A known effect opens one card rather than the whole atlas.
- The custom-spell route composes V216 combat and V217 SQL evidence. The capability matrix records 14 server-registered service types and 16 consumed hook interface types and identifies the absence of a dedicated public spell registry/general cast/damage hook at this commit. No invented API presented as implemented.
- The motivating scenario `one-shot` routes to effect 141; the manual source path documents delay, Fulmina, the combat death pipeline and suitable existing tests. The full numeric IDs list confirms 30043 and 3450 are among the spells referencing that effect. Neither the mod nor the engine is modified by this patch.

## Validation / evidence limits

Source pinned to 41ae9815d52d44d9ccd346810010acb5da96aea5. The same source package and nested SQLite world.db used for V217 were analyzed. The independent validator compares every card to SQLite metadata and a separate JSON aggregate query, checks source anchors, links, exact routing and all JSON parseability. See V218-VALIDATION.json.

No gameplay is run. Static lexical comparisons, assignments, and named test symbols are candidates, not an exhaustive semantic call graph. Catalogue IDs and metadata are factual numeric identifiers; no full spell entries, descriptions, icons, animations, database file or copyrighted client assets are republished. For a live server version, verify actual sources and migrated schema.

## Regenerate

Node 24 (node:sqlite). Use the same extracted upstream source tree as V217, including world.db unpacked from datos/world.zip. Generate into a separate empty overlay folder against the V217 docs clone:

```bash
node tools/build-effects-v218.mjs <upstream> <docs> <overlay>
node tests/validate-effects-v218.mjs <upstream> <docs> <overlay>
```

This patch only modifies documentation and documentation tooling.
