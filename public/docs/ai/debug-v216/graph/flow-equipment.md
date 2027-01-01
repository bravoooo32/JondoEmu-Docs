# V216 static impact — flow-equipment

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Network.GameNodeProxy.DispatchTypedAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameFrame?, Jondo.Unity.Server.Network.GameEntryService, Jondo.Unity.Server.Handlers.CharacteristicsHandler?)](flow-equipment/01-dispatchtypedasync.md) — GameNodeProxy.cs:565; 24 in / 250 out
- [Jondo.Unity.Server.Handlers.EquipmentHandler.MoveAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.ObjectSetPositionRequest)](flow-equipment/02-moveasync.md) — EquipmentHandler.cs:93; 13 in / 6 out
- [Jondo.Unity.Server.Handlers.EquipmentHandler.Bag](flow-equipment/03-bag.md) — EquipmentHandler.cs:37; 0 in / 0 out
- [Jondo.Unity.Server.Handlers.EquipmentHandler.MoveItemAsync(Jondo.Unity.Server.Network.GameSession, long, int, bool)](flow-equipment/04-moveitemasync.md) — EquipmentHandler.cs:129; 15 in / 55 out
- [Jondo.Unity.Server.Handlers.EquipmentHandler.ReturnToBagAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item, long)](flow-equipment/05-returntobagasync.md) — EquipmentHandler.cs:42; 2 in / 9 out
- [Jondo.Unity.Server.DatabaseManager.SaveItemPosition(long, int, long, string?)](flow-equipment/06-saveitemposition.md) — DatabaseManager.cs:4173; 16 in / 0 out
- [Jondo.Unity.Server.Managers.Equipment.Move(Jondo.Unity.Server.Network.GameSession, long, int)](flow-equipment/07-move.md) — Equipment.cs:448; 22 in / 3 out
- [Jondo.Unity.Server.Handlers.EquipmentHandler.MovedAsync(Jondo.Unity.Server.Network.GameSession, long, int)](flow-equipment/08-movedasync.md) — EquipmentHandler.cs:39; 10 in / 2 out
