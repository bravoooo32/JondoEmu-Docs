# CastAsync

Source: [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 5817–6368.

18 incoming / 166 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Combat.CarryAndThrowTests.Board.CastAsync(int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CarryAndThrowTests.cs#L131) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CarryAndThrowTests.cs#L136) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Combat.CastSequenceTests.A_weapon_blow_opens_and_closes_a_weapon_sequence_around_a_set_off_one()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CastSequenceTests.cs#L43) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CastSequenceTests.cs#L70) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Combat.CrossClassTurnTests.OneFight(System.Random, int, long\[\], string\[\], Jondo.Unity.Tests.Economy.ClientPipe\[\], System.Collections.Generic.List&lt;int&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CrossClassTurnTests.cs#L150) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CrossClassTurnTests.cs#L216) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.SpellEffects.De(int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L6063)
- → [Jondo.Unity.Server.Program.LogDebug(string)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L504) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5826)
- → [Jondo.Unity.Server.Managers.OsatopiaDeck.Allowed(Jondo.Unity.World.Fights.FightInstance, Jondo.Unity.World.Fights.Fighter, int, out Jondo.Unity.Server.Managers.OsatopiaDeck.Form?, out Jondo.Unity.Server.Managers.OsatopiaDeck.Choice?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/OsatopiaDeck.cs#L393) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5836)

[Route impact index](../diag-spell.md)
