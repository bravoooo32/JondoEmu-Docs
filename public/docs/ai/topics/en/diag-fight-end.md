# Fight stuck at the end or missing result screen

Last enemy is dead or defeat declared, but a player remains in the fight, gets no results or cannot return to map.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- fightId, fight type and rules, turn, living sides, waves, fight state, expected result, last event and possible ACK; client and commit.
- Distinguish truly ongoing fight, claimed settlement, missing result, incomplete map return and missing replacement group.
## Diagnostic tree — check in this order
1. Check victory rule and living fighters; special fights (survival, protected ally, waves) do not all finish at the last visible enemy. Inspect incoming paths of EndFightAsync with impact.py.
2. If EndFightAsync was called, check TryClaimSettlement; never bypass the guard. Trace PlanRewards then TerminarParaUnoAsync for each participant and SpectatorsSeeTheEndAsync. Check winner/loser results.
3. If results exist but player is stuck inspect BackOnTheMapAsync, FightOffTheMapAsync and FightOverForTheWorldAsync. On surrender check the death sequence acknowledgement before results.
## Validation and invariants
- Test victory, defeat and surrender with two participants, plus special rule when relevant. Verify single result and reward per player, audience and map return.
- Do not force a second settlement to repair a missing screen.
## Documented precedent
FightEndTests covers survival and defeat in bot turn; FightAbandonmentTests checks results wait for death sequence acknowledgment.
## AI retrieval tools
```bash
python impact.py EndFightAsync --depth 2
python impact.py TryClaimSettlement --depth 2
python impact.py TerminarParaUnoAsync --depth 2
python impact.py BackOnTheMapAsync --depth 2
python impact.py FightOverForTheWorldAsync --depth 2
```
## Candidate tests, not run here
- `FightEndTests` — `Jondo.Unity.Tests/Combat/FightEndTests.cs:25`
- `FightEndTests` — `Jondo.Unity.Tests/Combat/FightEndTests.cs:92`
- `FightAbandonmentTests` — `Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~FightAbandonmentTests|FullyQualifiedName~FightEndTests"
```
## Related guides
- [Combat, spells and effects](combat.md)
- [Missing loot, unexpected rate or wrong recipient](diag-loot.md)
- [Invisible or ghost player after map change](diag-player-presence.md)

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14762](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14762)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14773)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14785](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14785)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14796](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14796)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14799](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14799)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14809](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14809)
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L25)
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L92)
- [Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs#L34)
