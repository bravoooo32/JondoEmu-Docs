# Objectif de quête bloqué

**quest-progress · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Identifier questId, objectiveId, condition et producteur réel (dialogue, combat, inventaire). ObjectiveAsync refuse les validations réservées au serveur; inspecter bindings et QuestStateService si état correct mais UI obsolète. Ne pas forcer l’objectif.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/QuestHandler.cs:31 — `public static async Task ObjectiveAsync(GameSession session, int questId, int objectiveId)`
- Jondo.Unity.Server/Network/QuestStateService.cs:38 — `internal static Task SendProgressAsync(GameSession session, GameEvent message)`
- Jondo.Unity.Server/Managers/Quests.cs:3370 — `public static async Task TickAsync(GameSession session, int questId, int objectiveId,`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181 — `public async Task Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat()`

Données: content/quests/objectives.json; world.db: CharacterQuests.

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)



Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-quest-stuck.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/quest-progress.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/quest-progress.md) · [JSON](../graph/quest-progress.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/quest-progress.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/quest-progress.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
