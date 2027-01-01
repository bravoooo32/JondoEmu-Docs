# Objectif de quête bloqué

Identifier questId, objectiveId, condition et producteur réel (dialogue, combat, inventaire). ObjectiveAsync refuse les validations réservées au serveur; inspecter bindings et QuestStateService si état correct mais UI obsolète. Ne pas forcer l’objectif.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/QuestHandler.cs:31 — `public static async Task ObjectiveAsync(GameSession session, int questId, int objectiveId)`
- Jondo.Unity.Server/Network/QuestStateService.cs:38 — `internal static Task SendProgressAsync(GameSession session, GameEvent message)`
- Jondo.Unity.Server/Managers/Quests.cs:3370 — `public static async Task TickAsync(GameSession session, int questId, int objectiveId,`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181 — `public async Task Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat()`

Données: content/quests/objectives.json; world.db: CharacterQuests.

Guide détaillé V212: [V212](../../topics/fr/diag-quest-stuck.md).

[Impact V214 (optionnel)](../../impact/topics/quest-progress.json).
