# Fight stuck at end

Check victory, waves, allies and living fighters then EndFightAsync/single settlement claim. Follow PlanRewards, per-participant result, return to map; check sequence ACK on surrender. Never settle twice.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:14760 — `private static async Task EndFightAsync(FightInstance fight)`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14762 — `if (!fight.TryClaimSettlement()) return;`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14785 — `return TerminarParaUnoAsync(sesion, fight,`

Candidate tests not run:
- Jondo.Unity.Tests/Combat/FightEndTests.cs:92 — `public async Task A_fight_lost_in_the_bots_turn_waits_for_the_client_to_play_it()`

V212 detailed guide: [V212](../../topics/en/diag-fight-end.md).

[V214 impact (optional)](../../impact/topics/fight-end.json).
