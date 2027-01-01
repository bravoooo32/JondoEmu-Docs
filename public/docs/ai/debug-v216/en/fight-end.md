# Fight stuck at end

**fight-end · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Check victory, waves, allies and living fighters then EndFightAsync/single settlement claim. Follow PlanRewards, per-participant result, return to map; check sequence ACK on surrender. Never settle twice.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:14760 — `private static async Task EndFightAsync(FightInstance fight)`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14762 — `if (!fight.TryClaimSettlement()) return;`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14785 — `return TerminarParaUnoAsync(sesion, fight,`

Candidate tests not run:
- Jondo.Unity.Tests/Combat/FightEndTests.cs:92 — `public async Task A_fight_lost_in_the_bots_turn_waits_for_the_client_to_play_it()`

V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-fight-end.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/fight-end.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/fight-end.md) · [JSON](../graph/fight-end.json). 1 selected roots, 1/1 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/fight-end.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/fight-end.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
