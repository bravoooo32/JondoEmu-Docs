# V216 static impact — diag-spell

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Network.GameNodeProxy.DispatchTypedAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameFrame?, Jondo.Unity.Server.Network.GameEntryService, Jondo.Unity.Server.Handlers.CharacteristicsHandler?)](diag-spell/01-dispatchtypedasync.md) — GameNodeProxy.cs:565; 24 in / 250 out
- [Jondo.Unity.Server.Handlers.FightHandler.HandleLiveRequestAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest, int)](diag-spell/02-handleliverequestasync.md) — FightHandler.cs:2159; 6 in / 4 out
- [Jondo.Unity.Server.Handlers.FightHandler.CastAsync(System.Net.Sockets.NetworkStream, Jondo.Unity.World.Fights.FightInstance, int, int, System.Func&lt;Jondo.Unity.Protocol.Game.TextInformationEvent, System.Threading.Tasks.Task&gt;?)](diag-spell/03-castasync.md) — FightHandler.cs:5817; 18 in / 166 out
- [Jondo.Unity.Server.Managers.SpellEffects.De(int, int)](diag-spell/04-de.md) — SpellEffects.cs:520; 536 in / 1 out
- [Jondo.Unity.Server.Managers.SpellEffects.Criticos(int, int)](diag-spell/05-criticos.md) — SpellEffects.cs:523; 13 in / 1 out
- [Jondo.Unity.Server.Managers.EffectEngine.Resolver(Jondo.Unity.World.Fights.FightInstance, Jondo.Unity.World.Fights.Fighter, int, int, Jondo.Unity.World.Fights.Fighter, string, int, int, int, bool, int, Jondo.Unity.World.Fights.Fighter, System.Collections.Generic.HashSet&lt;long&gt;, System.Collections.Generic.IReadOnlyList&lt;Jondo.Unity.Server.Managers.SpellEffect&gt;, int, bool, bool, bool, bool)](diag-spell/06-resolver.md) — EffectEngine.cs:3284; 245 in / 20 out
