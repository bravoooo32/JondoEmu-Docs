# V216 — AI-first debug overlay

1. Extract this ZIP at the root of your existing JondoEmu-Docs clone (base commit of docs: 61f3c89155e61df85f74f16224561aecca4c6991). Replace only files included. Do not delete the existing public/docs tree.
2. Launch GitHub Desktop, inspect changes, commit and push. The existing Pages workflow publishes public/.
3. Open https://bravoooo32.github.io/JondoEmu-Docs/llms.txt and verify it says V216, then try the prompt from README. In a web-enabled chat, ask about an actual bug; the model should open one route and source evidence. If it cannot browse, supply just the relevant compact card or code files.

Generated from the uploaded V215 pass 2 audit and existing V212/V213 documentation. To regenerate (Node.js 22+): `node tools/build-debug-v216.mjs <docs-repo> <audit-folder> <empty-overlay-path>`. Use a separate output directory. No raw 500 MB export inside this overlay. No upstream code changes.

Scope: 23 routes (13 V212 + 10 V213), 3 languages, 23168 non-test method records. The graph is a bounded static index; V215 tests not executed.
