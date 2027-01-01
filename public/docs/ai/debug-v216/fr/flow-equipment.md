# Équiper un objet et synchroniser l’inventaire

**flow-equipment · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Du déplacement d’un UID jusqu’aux statistiques, au look et à la persistance.

## Diagnostic / chemin d’exécution
1. ObjectSetPositionRequest est filtré par GameEntryDispatch.IsAllowed puis MoveAsync pousse la session. UID zéro ignoré, position 0 = amulette (pas le sac 63). Après placement de combat, déplacement refusé et position actuelle renvoyée si connue. Nourrir familier légendaire peut consommer la demande.
   [GameNodeProxy.cs:656](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L656) · [EquipmentHandler.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) · [EquipmentHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L37)
2. MoveItemAsync vérifie objet lié, propriété UID, type de percepteur, compatibilité slot, doublon de set/Dofus, niveau et critères. Les contrôles de port se font avant mutation; le retour au sac est distinct. En cas de refus, correction de position ou erreur de niveau.
   [EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) · [EquipmentHandler.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L136) · [EquipmentHandler.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L173) · [EquipmentHandler.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L213)
3. Si pile et destination portée, SplitOne crée un UID pour une unité, annonce quantité restante et nouvel objet, puis remplace l’UID de travail. Les anciens occupants retournent au sac, fusion possible uniquement avec pile compatible et sans fusionner avec objet entrant.
   [EquipmentHandler.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L225) · [EquipmentHandler.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L236) · [EquipmentHandler.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42)
4. SaveItemPosition UPDATE CharacterItems avec UID ET CharacterId, position et effets éventuels (puits de forgemagie). Equipment.Move modifie EquipmentItems; RememberWorn actualise la vue portée même si Move ne connaît pas UID. Note: le booléen SQL ne bloque pas systématiquement la mutation mémoire; vérifier ce cas lors d’un défaut de persistance.
   [EquipmentHandler.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262) · [DatabaseManager.cs:4173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) · [Equipment.cs:448](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L448) · [EquipmentHandler.cs:272](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L272)
5. ObjectMovementEvent indique position; rafraîchit wardrobe, poids, présence et apparence, attitudes, bonus de set (SetUpdateEvent). Si known et sheet, envoie caractéristiques et rafraîchit placement combat; ExperienceLimitHandler notifie changement de bonus XP. Une anomalie graphique sans état faux est à diagnostiquer dans ces sorties.
   [EquipmentHandler.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L39) · [EquipmentHandler.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L279) · [EquipmentHandler.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L290) · [EquipmentHandler.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L317) · [EquipmentHandler.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L329)

## Données et stockage
`CharacterItems`, `ItemTemplates`, `SessionState.EquipmentItems`, `content/items/bound.json`, `ItemTemplates`, `ObjectSetPositionRequest`, `ObjectMovementEvent`, `ObjectDeletedEvent`, `ObjectAddedEvent`, `ObjectQuantityEvent`, `SetUpdateEvent`

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md) · [ItemTemplates](../../sql-v217/tables/itemtemplates.md)


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L293) — One_goes_on_and_the_other_stays_in_the_bag
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L156) — A_failed_merge_keeps_the_destination_stack_and_caches_unchanged
- [Jondo.Unity.Tests/World/EquipLevelTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EquipLevelTests.cs#L71) — Taking_something_off_is_never_refused

## Limites / invariants
Tester UID étranger, slot incompatible, pile, remplacement et reconnexion; ne pas affaiblir critères. Vérifier état mémoire, SQL, poids et statistiques séparément.
Ne couvre pas tous les usages, suppressions ou échanges; atomicité des changements multiples non garantie par ce parcours.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/flow-equipment.md) · [JSON](../graph/flow-equipment.json). 8 selected roots, 19/19 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/flow-equipment.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/flow-equipment.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
