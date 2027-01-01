# Equipping an item and syncing inventory

**flow-equipment · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
From moving a UID to stats, appearance and persistence.

## Diagnostic / execution path
1. ObjectSetPositionRequest passes GameEntryDispatch.IsAllowed then MoveAsync pushes the session. UID zero ignored, position 0 is amulet (not bag 63). After fight placement, moving refused and current position resent if known. Legendary pet feed can consume request.
   [GameNodeProxy.cs:656](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L656) · [EquipmentHandler.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) · [EquipmentHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L37)
2. MoveItemAsync checks bound item, UID ownership, collector type, slot compatibility, set/Dofus duplication, level and criteria. Wear checks precede mutation; return to bag is distinct. Refusal resends position or level error.
   [EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) · [EquipmentHandler.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L136) · [EquipmentHandler.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L173) · [EquipmentHandler.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L213)
3. If stacked and worn destination, SplitOne creates a UID for one unit, sends remaining quantity and new item, then replaces working UID. Existing occupants return to bag; compatible merge possible but never into incoming item.
   [EquipmentHandler.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L225) · [EquipmentHandler.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L236) · [EquipmentHandler.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42)
4. SaveItemPosition updates CharacterItems by UID AND CharacterId, position and optional effects (forgemagic pool). Equipment.Move mutates EquipmentItems; RememberWorn updates worn view even if Move does not know UID. Note: SQL boolean does not always block memory mutation; investigate on persistence failure.
   [EquipmentHandler.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262) · [DatabaseManager.cs:4173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) · [Equipment.cs:448](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L448) · [EquipmentHandler.cs:272](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L272)
5. ObjectMovementEvent reports position; refreshes wardrobe, weight, presence and look, emotes, set bonus (SetUpdateEvent). If known and sheet, sends characteristics and refreshes combat placement; ExperienceLimitHandler notifies XP bonus changes. Display-only issue belongs in these outputs.
   [EquipmentHandler.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L39) · [EquipmentHandler.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L279) · [EquipmentHandler.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L290) · [EquipmentHandler.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L317) · [EquipmentHandler.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L329)

## Data and persistence
`CharacterItems`, `ItemTemplates`, `SessionState.EquipmentItems`, `content/items/bound.json`, `ItemTemplates`, `ObjectSetPositionRequest`, `ObjectMovementEvent`, `ObjectDeletedEvent`, `ObjectAddedEvent`, `ObjectQuantityEvent`, `SetUpdateEvent`

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md) · [ItemTemplates](../../sql-v217/tables/itemtemplates.md)


## Candidate tests (not executed)
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L293) — One_goes_on_and_the_other_stays_in_the_bag
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L156) — A_failed_merge_keeps_the_destination_stack_and_caches_unchanged
- [Jondo.Unity.Tests/World/EquipLevelTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EquipLevelTests.cs#L71) — Taking_something_off_is_never_refused

## Limits / invariants
Test foreign UID, invalid slot, stack, replacement and reconnect; do not weaken criteria. Verify memory, SQL, weight and stats separately.
Does not cover all item use, deletion or exchange; atomicity of multi-step changes not established.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/flow-equipment.md) · [JSON](../graph/flow-equipment.json). 8 selected roots, 19/19 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/flow-equipment.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/flow-equipment.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
