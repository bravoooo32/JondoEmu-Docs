# V213 — Routing and context benchmark / Bilan du routage

Base documentation: published V212, GitHub commit `02196fc7fe052220ef061b85b8c95563a0c117bd`.
Upstream JondoEmu: `41ae9815d52d44d9ccd346810010acb5da96aea5`.

## Résultats / Results
- 10 scénarios, 30 fiches FR/EN/ES, 30 requêtes attendues + 3 sans résultat, vérifiées par script.
- 44 emplacements source/tests vérifiés textuellement au commit ci-dessus.
- Documentation seule: 25,378 → 8,957 tokens (64.71% reduction).
- Documentation + mêmes extraits source: 39,120 → 22,699 tokens (41.98% reduction).
- Temps local médian sur 10 cas, 31 répétitions alternées (sans réseau ni IA): V212 20.612 ms, V213 20.799 ms. Pas de gain de vitesse significatif mesuré ici.

| Route | V212 docs + code | V213 docs + code | Reduction |
|---|---:|---:|---:|
| floor-passage | 3,217 | 2,244 | 30.25% |
| dungeon-exit-npc | 3,803 | 2,547 | 33.03% |
| interactive-bin | 3,286 | 2,348 | 28.55% |
| dungeon-archmonster | 5,184 | 2,478 | 52.2% |
| loot | 3,827 | 2,314 | 39.53% |
| equipment | 5,809 | 2,152 | 62.95% |
| quest-progress | 3,314 | 2,025 | 38.9% |
| player-presence | 3,409 | 2,078 | 39.04% |
| spell-cast | 3,903 | 2,612 | 33.08% |
| fight-end | 3,368 | 1,901 | 43.56% |

## Méthode / Method
Tiktoken 0.14.0, o200k_base. For each case: published V212 llms.txt + French functional index + one selected existing guide, versus V213 llms.txt + French fast index + one short card. Each receives identical ±12-line source/test excerpts from the pinned source. No source scanning, SQL results, model reasoning, final response or network in the measurement. Route selection for the examples is predetermined for V212 and checked by keyword matcher for V213. The authored examples are not a blind test. The baseline uses only one guide even when a real investigation might require more. These are **retrieval-context token counts, not billed model tokens or an end-to-end AI benchmark**. No overall token or latency guarantee.

## Validation / Vérifications
- Actual JavaScript tested in a simulated DOM (Node): 30 queries across FR/EN/ES, three unmatched queries, default list and language-specific links.
- All existing fallback topic paths: 9 French pages fetched and 18 English/Spanish pages HTTP 200 on published V212.
- Full browser rendering not verified: local Chromium executable unavailable. Deployment not performed.
- No JondoEmu code changed; game C# tests listed are candidates, not executed.
- New cards are concise routing hints, not exhaustive documentation or proof that a reported bug is reproduced.

## Reproduce / Reproduire
From the repository overlay, with Python and Node:
```sh
python -m pip install tiktoken==0.14.0
python tests/benchmark-v213.py /path/to/JondoEmu
node tests/test-router-v213.js
```
For a full AI benchmark, use two independent sessions of the same model per issue, same tools and commit, record API usage (input/output/cache/reasoning), elapsed time, verified diagnosis, tests and regression risk. Repeat before claiming general savings.
