# Quest objective stuck

**quest-progress · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Identify questId, objectiveId, criterion and real producer (dialogue, fight, inventory). ObjectiveAsync rejects server-only claims; inspect bindings and QuestStateService if server state is correct but UI stale. Do not force completion.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/QuestHandler.cs:31 — `public static async Task ObjectiveAsync(GameSession session, int questId, int objectiveId)`
- Jondo.Unity.Server/Network/QuestStateService.cs:38 — `internal static Task SendProgressAsync(GameSession session, GameEvent message)`
- Jondo.Unity.Server/Managers/Quests.cs:3370 — `public static async Task TickAsync(GameSession session, int questId, int objectiveId,`

Candidate tests not run:
- Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181 — `public async Task Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat()`

Data: content/quests/objectives.json; world.db: CharacterQuests.

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)



V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-quest-stuck.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/quest-progress.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/quest-progress.md) · [JSON](../graph/quest-progress.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/quest-progress.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/quest-progress.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
