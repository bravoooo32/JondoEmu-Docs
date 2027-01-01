# Combat bloqué à la fin

Contrôler victoire, vagues, alliés et combattants vivants puis EndFightAsync/claim unique. Suivre PlanRewards, émission par participant, retour carte; vérifier ACK de séquence si abandon. Ne pas doubler le règlement.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:14760 — `private static async Task EndFightAsync(FightInstance fight)`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14762 — `if (!fight.TryClaimSettlement()) return;`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14785 — `return TerminarParaUnoAsync(sesion, fight,`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Combat/FightEndTests.cs:92 — `public async Task A_fight_lost_in_the_bots_turn_waits_for_the_client_to_play_it()`

Guide détaillé V212: [V212](../../topics/fr/diag-fight-end.md).

[Impact V214 (optionnel)](../../impact/topics/fight-end.json).
