# Combat bloqué à la fin

**fight-end · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Contrôler victoire, vagues, alliés et combattants vivants puis EndFightAsync/claim unique. Suivre PlanRewards, émission par participant, retour carte; vérifier ACK de séquence si abandon. Ne pas doubler le règlement.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:14760 — `private static async Task EndFightAsync(FightInstance fight)`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14762 — `if (!fight.TryClaimSettlement()) return;`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14785 — `return TerminarParaUnoAsync(sesion, fight,`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Combat/FightEndTests.cs:92 — `public async Task A_fight_lost_in_the_bots_turn_waits_for_the_client_to_play_it()`

Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-fight-end.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/fight-end.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/fight-end.md) · [JSON](../graph/fight-end.json). 1 selected roots, 1/1 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/fight-end.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/fight-end.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
