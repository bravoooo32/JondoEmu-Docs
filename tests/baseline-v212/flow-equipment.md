# Équiper un objet et synchroniser l’inventaire

Du déplacement d’un UID jusqu’aux statistiques, au look et à la persistance.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revue statique du commit épinglé, pas une trace runtime. Les références et alias sont vérifiés dans la source; ne pas mélanger les profils.

## Chaîne d’exécution

### 1. Demande du client
ObjectSetPositionRequest est filtré par GameEntryDispatch.IsAllowed puis MoveAsync pousse la session. UID zéro ignoré, position 0 = amulette (pas le sac 63). Après placement de combat, déplacement refusé et position actuelle renvoyée si connue. Nourrir familier légendaire peut consommer la demande.
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:656](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L656) — `case Game.ObjectSetPositionRequest position:`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) — `public static async Task MoveAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L37) — `public const int Bag = 63`
### 2. Validation
MoveItemAsync vérifie objet lié, propriété UID, type de percepteur, compatibilité slot, doublon de set/Dofus, niveau et critères. Les contrôles de port se font avant mutation; le retour au sac est distinct. En cas de refus, correction de position ou erreur de niveau.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) — `public static async Task<bool> MoveItemAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L136) — `Managers.BoundItems.Refuses(session, uid, position)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L173) — `!Managers.Equipment.MayGoIn(loSuyo.Template, position)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L213) — `!await ItemUseHandler.CriterionHoldsAsync`
### 3. Piles et remplacement
Si pile et destination portée, SplitOne crée un UID pour une unité, annonce quantité restante et nouvel objet, puis remplace l’UID de travail. Les anciens occupants retournent au sac, fusion possible uniquement avec pile compatible et sans fusionner avec objet entrant.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L225) — `Managers.Equipment.SplitOne(session, stack)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L236) — `Managers.Equipment.Occupants(session, position, uid)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42) — `private static async Task ReturnToBagAsync`
### 4. Persistance
SaveItemPosition UPDATE CharacterItems avec UID ET CharacterId, position et effets éventuels (puits de forgemagie). Equipment.Move modifie EquipmentItems; RememberWorn actualise la vue portée même si Move ne connaît pas UID. Note: le booléen SQL ne bloque pas systématiquement la mutation mémoire; vérifier ce cas lors d’un défaut de persistance.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262) — `bool stored = DatabaseManager.SaveItemPosition`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:4173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) — `public static bool SaveItemPosition`
- [Jondo.Unity.Server/Managers/Equipment.cs:448](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L448) — `public static bool Move(GameSession session`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:272](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L272) — `Managers.Equipment.RememberWorn(session, uid, position, moved?.Effects)`
### 5. Synchronisation
ObjectMovementEvent indique position; rafraîchit wardrobe, poids, présence et apparence, attitudes, bonus de set (SetUpdateEvent). Si known et sheet, envoie caractéristiques et rafraîchit placement combat; ExperienceLimitHandler notifie changement de bonus XP. Une anomalie graphique sans état faux est à diagnostiquer dans ces sorties.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L39) — `private static Task MovedAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L279) — `await InventoryMessages.WeighAsync(session)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L290) — `await MapPresenceService.Live.RefreshAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L317) — `await session.SendAsync(new Game.SetUpdateEvent`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L329) — `await CharacteristicsMessages.Live.SendAsync(session)`
## Données et stockage
- `SessionState.EquipmentItems`, `content/items/bound.json`, `ItemTemplates`
- `CharacterItems`, `ItemTemplates`
## Messages et profils
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `ObjectSetPositionRequest` | [iuk](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1068) | [ixj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1172) | [iws](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1127) |
| `ObjectMovementEvent` | [ivq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1274) | [ivr](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1323) | [iux](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1278) |
| `ObjectDeletedEvent` | [ium](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1093) | [ivu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1197) | [iuh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1152) |
| `ObjectAddedEvent` | [iua](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1056) | [iwn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1160) | [iuu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1115) |
| `ObjectQuantityEvent` | [ivj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1240) | [ivs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1289) | [iuv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1244) |
| `SetUpdateEvent` | [iwd](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L7059) | [iul](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6786) | [iwk](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6924) |
## Tests à lire (non exécutés en V5)
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L293) — `One_goes_on_and_the_other_stays_in_the_bag`
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L156) — `A_failed_merge_keeps_the_destination_stack_and_caches_unchanged`
- [Jondo.Unity.Tests/World/EquipLevelTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EquipLevelTests.cs#L71) — `Taking_something_off_is_never_refused`
## Risques de régression
Tester UID étranger, slot incompatible, pile, remplacement et reconnexion; ne pas affaiblir critères. Vérifier état mémoire, SQL, poids et statistiques séparément.
## Limites
Ne couvre pas tous les usages, suppressions ou échanges; atomicité des changements multiples non garantie par ce parcours.
## Pour approfondir
- [change-inventory](change-inventory.md)
- [Butin et récompenses de combat](flow-fight-rewards.md)
- [debug-session](debug-session.md)

## Pinned sources
