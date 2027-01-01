# Equipping an item and syncing inventory

From moving a UID to stats, appearance and persistence.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Static review of the pinned commit, not a runtime trace. References and aliases are checked in source; never mix profiles.

## Execution chain

### 1. Client request
ObjectSetPositionRequest passes GameEntryDispatch.IsAllowed then MoveAsync pushes the session. UID zero ignored, position 0 is amulet (not bag 63). After fight placement, moving refused and current position resent if known. Legendary pet feed can consume request.
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:656](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L656) — `case Game.ObjectSetPositionRequest position:`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) — `public static async Task MoveAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L37) — `public const int Bag = 63`
### 2. Validation
MoveItemAsync checks bound item, UID ownership, collector type, slot compatibility, set/Dofus duplication, level and criteria. Wear checks precede mutation; return to bag is distinct. Refusal resends position or level error.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) — `public static async Task<bool> MoveItemAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L136) — `Managers.BoundItems.Refuses(session, uid, position)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L173) — `!Managers.Equipment.MayGoIn(loSuyo.Template, position)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L213) — `!await ItemUseHandler.CriterionHoldsAsync`
### 3. Stacks and replacement
If stacked and worn destination, SplitOne creates a UID for one unit, sends remaining quantity and new item, then replaces working UID. Existing occupants return to bag; compatible merge possible but never into incoming item.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L225) — `Managers.Equipment.SplitOne(session, stack)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L236) — `Managers.Equipment.Occupants(session, position, uid)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42) — `private static async Task ReturnToBagAsync`
### 4. Persistence
SaveItemPosition updates CharacterItems by UID AND CharacterId, position and optional effects (forgemagic pool). Equipment.Move mutates EquipmentItems; RememberWorn updates worn view even if Move does not know UID. Note: SQL boolean does not always block memory mutation; investigate on persistence failure.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262) — `bool stored = DatabaseManager.SaveItemPosition`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:4173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) — `public static bool SaveItemPosition`
- [Jondo.Unity.Server/Managers/Equipment.cs:448](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L448) — `public static bool Move(GameSession session`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:272](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L272) — `Managers.Equipment.RememberWorn(session, uid, position, moved?.Effects)`
### 5. Synchronization
ObjectMovementEvent reports position; refreshes wardrobe, weight, presence and look, emotes, set bonus (SetUpdateEvent). If known and sheet, sends characteristics and refreshes combat placement; ExperienceLimitHandler notifies XP bonus changes. Display-only issue belongs in these outputs.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L39) — `private static Task MovedAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L279) — `await InventoryMessages.WeighAsync(session)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L290) — `await MapPresenceService.Live.RefreshAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L317) — `await session.SendAsync(new Game.SetUpdateEvent`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L329) — `await CharacteristicsMessages.Live.SendAsync(session)`
## Data and storage
- `SessionState.EquipmentItems`, `content/items/bound.json`, `ItemTemplates`
- `CharacterItems`, `ItemTemplates`
## Messages and profiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `ObjectSetPositionRequest` | [iuk](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1068) | [ixj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1172) | [iws](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1127) |
| `ObjectMovementEvent` | [ivq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1274) | [ivr](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1323) | [iux](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1278) |
| `ObjectDeletedEvent` | [ium](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1093) | [ivu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1197) | [iuh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1152) |
| `ObjectAddedEvent` | [iua](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1056) | [iwn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1160) | [iuu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1115) |
| `ObjectQuantityEvent` | [ivj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1240) | [ivs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1289) | [iuv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1244) |
| `SetUpdateEvent` | [iwd](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L7059) | [iul](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6786) | [iwk](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6924) |
## Tests to inspect (not run in V5)
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L293) — `One_goes_on_and_the_other_stays_in_the_bag`
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L156) — `A_failed_merge_keeps_the_destination_stack_and_caches_unchanged`
- [Jondo.Unity.Tests/World/EquipLevelTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EquipLevelTests.cs#L71) — `Taking_something_off_is_never_refused`
## Regression risks
Test foreign UID, invalid slot, stack, replacement and reconnect; do not weaken criteria. Verify memory, SQL, weight and stats separately.
## Limits
Does not cover all item use, deletion or exchange; atomicity of multi-step changes not established.
## Further reading
- [change-inventory](change-inventory.md)
- [Combat loot and rewards](flow-fight-rewards.md)
- [debug-session](debug-session.md)

## Pinned sources
