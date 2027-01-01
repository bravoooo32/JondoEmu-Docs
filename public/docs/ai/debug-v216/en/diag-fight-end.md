# Fight stuck at the end or missing result screen

**diag-fight-end · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
Last enemy is dead or defeat declared, but a player remains in the fight, gets no results or cannot return to map.

## Collect
- fightId, fight type and rules, turn, living sides, waves, fight state, expected result, last event and possible ACK; client and commit.
- Distinguish truly ongoing fight, claimed settlement, missing result, incomplete map return and missing replacement group.

## Diagnostic / execution path
1. Check victory rule and living fighters; special fights (survival, protected ally, waves) do not all finish at the last visible enemy. Inspect incoming paths of EndFightAsync with impact.py.
2. If EndFightAsync was called, check TryClaimSettlement; never bypass the guard. Trace PlanRewards then TerminarParaUnoAsync for each participant and SpectatorsSeeTheEndAsync. Check winner/loser results.
3. If results exist but player is stuck inspect BackOnTheMapAsync, FightOffTheMapAsync and FightOverForTheWorldAsync. On surrender check the death sequence acknowledgement before results.

## Source evidence
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — EndFightAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14762](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14762) — TryClaimSettlement
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14773) — PlanRewards
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14785](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14785) — TerminarParaUnoAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14796](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14796) — BackOnTheMapAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14799](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14799) — FightOffTheMapAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14809](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14809) — FightOverForTheWorldAsync

## Data and persistence
—


## Candidate tests (not executed)
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L25) — A_survival_fight
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L92) — A_fight_lost
- [Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs#L34) — Surrender_results_stay_pending

## Limits / invariants
- Test victory, defeat and surrender with two participants, plus special rule when relevant. Verify single result and reward per player, audience and map return.
- Do not force a second settlement to repair a missing screen.
FightEndTests covers survival and defeat in bot turn; FightAbandonmentTests checks results wait for death sequence acknowledgment.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-fight-end.md) · [JSON](../graph/diag-fight-end.json). 2 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-fight-end.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-fight-end.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
