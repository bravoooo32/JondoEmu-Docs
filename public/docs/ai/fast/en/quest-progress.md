# Quest objective stuck

Identify questId, objectiveId, criterion and real producer (dialogue, fight, inventory). ObjectiveAsync rejects server-only claims; inspect bindings and QuestStateService if server state is correct but UI stale. Do not force completion.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/QuestHandler.cs:31 — `public static async Task ObjectiveAsync(GameSession session, int questId, int objectiveId)`
- Jondo.Unity.Server/Network/QuestStateService.cs:38 — `internal static Task SendProgressAsync(GameSession session, GameEvent message)`
- Jondo.Unity.Server/Managers/Quests.cs:3370 — `public static async Task TickAsync(GameSession session, int questId, int objectiveId,`

Candidate tests not run:
- Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181 — `public async Task Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat()`

Data: content/quests/objectives.json; world.db: CharacterQuests.

V212 detailed guide: [V212](../../topics/en/diag-quest-stuck.md).

[V214 impact (optional)](../../impact/topics/quest-progress.json).
