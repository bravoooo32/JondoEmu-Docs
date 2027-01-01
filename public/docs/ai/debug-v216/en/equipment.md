# Equipment rejected / inventory

**equipment · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Record uid, template, position, level and criteria. MoveItemAsync validates ownership, slot and conditions, then split/occupants, SaveItemPosition and view updates. Do not bypass criteria or duplicate stacks.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129 — `public static async Task<bool> MoveItemAsync(GameSession session, long uid, int position, bool sheet = true)`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213 — `if (loSuyo != null && !await ItemUseHandler.CriterionHoldsAsync(session, loSuyo))`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262 — `bool stored = DatabaseManager.SaveItemPosition(uid, position, session.CharacterId, wornEffects);`

Candidate tests not run:
- Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293 — `public async Task One_goes_on_and_the_other_stays_in_the_bag()`

Data: world.db: CharacterItems.

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md)



V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/flow-equipment.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/equipment.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/equipment.md) · [JSON](../graph/equipment.json). 1 selected roots, 1/1 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/equipment.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/equipment.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
