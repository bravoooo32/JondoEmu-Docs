# JondoEmu-Docs — AI entry

This repository documents the upstream emulator. Do not confuse docs repository files with emulator source.

For debugging, read [public/llms.txt](public/llms.txt), select the route, verify upstream source at the documented SHA, request minimal missing evidence, propose smallest safe fix and targeted test. Use [project fallback](public/docs/ai/debug-v216/projects.md) or [exact symbol names](public/docs/ai/debug-v216/symbols.md) for unknown topics. No runtime guarantee. Do not claim test or build execution from a static audit.

## Copyable French prompt

Utilise JondoEmu-Docs comme point d'entrée : https://bravoooo32.github.io/JondoEmu-Docs/llms.txt (ou https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/llms.txt). Le code source est https://github.com/Keka-Bron/JondoEmu. Lis un seul index puis une fiche adaptée. Vérifie le code du commit exact de mon serveur, les données, les dépendances et les tests avant de proposer un correctif minimal. Distingue faits, hypothèses et tests non exécutés. N'invente ni méthodes ni résultats. Si tu ne peux pas accéder aux liens, dis-le et demande seulement les fichiers nécessaires.

Mon problème : [décrire ici]

## V217 SQL atlas
For persistence diagnostics and proposed SQL, open [one SQL table card](public/docs/ai/sql-v217/index-en.md) (FR/ES equivalents). Fetch exact table path under `public/docs/ai/sql-v217/tables/<lowercase-name>.md` or JSON; do not load all 305 entries. Confirm the live database schema with read-only PRAGMA before a write; the bundled schema, static CREATE TABLE declarations and test fixtures are separate evidence. SQL references and method joins are static, not a runtime trace. Inspect migrations, content layers and caches before changing data.

## V218 spell effects and mod routing
For a spell or effect feature, use [the V218 effect atlas](public/docs/ai/effects-v218/index-en.md) (FR/ES equivalents); one exact EffectId card or [custom spell route](public/docs/ai/effects-v218/mod-en.md). The classifier is not exhaustive implementation proof. Inspect source, public mod capabilities, grant/authorization, client and cache before writing.

## V219 symptom routing and silent returns
Start with [V219 FR](public/docs/ai/debug-v219/index-fr.md), [EN](public/docs/ai/debug-v219/index-en.md) or [ES](public/docs/ai/debug-v219/index-es.md). Select one card; prefer the specific guild contribution MAX symptom over generic protocol. The new [catalogue](public/docs/ai/debug-v219/silent-rejects.json) contains five source-checked silent returns, not an exhaustive audit. Never infer runtime behavior from guards alone.
