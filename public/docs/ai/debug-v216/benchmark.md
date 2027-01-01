# Benchmark DeepSeek / AI assistants — V216 (not yet executed)

Goal: measure the real value of the documentation, not index accuracy alone. In separate fresh chats, same model, tools, source SHA (`41ae9815d52d44d9ccd346810010acb5da96aea5`), final user question and time budget, compare A = upstream only, B = upstream + V216 entry; optionally C = V214 archive. Enable source browsing in both. If the assistant cannot open URLs, mark access failure instead of scoring invented answers. Repeat three times per task if possible.

| Scenario | Expected relevant route(s) | Critical source evidence / check |
|---|---|---|
| Des monstres hors zone apparaissent à Astrub après victoire. | diag-monster-spawn / flow-monster-spawn | GetSpawnableMonsterIds, RespawnOneGroup, MapMobs, MonsterVetoTests |
| Un PNJ de quête est absent pour un seul personnage. | diag-npc-visibility | Npcs.VisibleNow, NpcSpawns, quest visibility tests |
| Un drop annoncé dans le bestiaire semble ne jamais tomber. | diag-loot / loot / flow-fight-rewards | RollLoot, DropPercentForGrade, ProspectingLootTests |
| Je lance un sort et les dégâts sont différents du résultat attendu. | diag-spell / spell-cast | CastAsync, SpellEffects, EffectEngine, SpellDamageOrderTests |
| Un joueur n'apparaît pas chez les autres après changement de carte. | diag-player-presence / player-presence | exact path and method evidence from card, distinction server/client |
| Un équipement ne peut pas être placé dans son emplacement. | equipment / flow-equipment | exact item/equip path and targeted test candidates |
| La fin du combat ne fait pas apparaître la fenêtre des récompenses. | diag-fight-end / fight-end | server reward and end-of-fight path; do not assume client problem |
| Un message échoue uniquement en 3.8.2.5. | diag-protocol | exact version/commit and wire mapping; don't mix profile data |

Record input and output tokens if actually available (including tool-returned text; record cache separately), wall time, source paths consulted, route selected, correctness of file+symbol+line at the pinned commit, whether the proposed fix passes targeted tests, hallucinated references, caveats. Do not equate copied bytes or character count with tokens. If token telemetry is not offered by the interface, report that limitation and measure retrieval size, not actual tokens.

Scoring per scenario (0–10): correct mechanism 0–2, exact source evidence 0–2, cause/hypotheses separation 0–2, accurate fix or diagnostic next step 0–2, test plan + execution honesty 0–2. Compare median paired token and time savings only with equal or improved quality.

This plan has not run on DeepSeek. The V216 local validation checks data structure and static links, not model behavior.
