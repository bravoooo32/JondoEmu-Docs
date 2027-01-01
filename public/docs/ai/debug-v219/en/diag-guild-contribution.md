# Guild kamas contribution: MAX / confirmation does nothing

**V219 · 41ae9815d52d44d9ccd346810010acb5da96aea5 · source-reviewed-runtime-unverified**

## Verified cause (static)
MAX selects several units (example: 4 units = 40,000 kamas), then Confirm has no effect. At the audited commit, any count other than 0 or 1 returns without a success response. The existing test even requires rejection of 2. The actual request sent by the client still needs capture.

[GuildHandler.ContributeAsync / ContributionCount](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1361)

## Source path
Typed request → dispatch → handler checks → guild allowance and balance → character save → activity, tokens and response events. The first guard rejects the batch before mutation.

- [InteractionMessages.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/InteractionMessages.cs#L17) — record GuildContributionRequest(int ContributionCount)
- [GuildDispatch.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GuildDispatch.cs#L35) — case GuildContributionRequest contribution:
- [GuildHandler.cs:1358](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1358) — public static async Task ContributeAsync(
- [GuildStore.cs:1104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1104) — public static int Contribute(long characterId, long guildId)
- [DatabaseManager.cs:3320](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3320) — internal static void SaveCharacter(SessionState state)
- [GuildActivity.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L236) — public static Credited Credit(
- [GuildMissionWatcher.cs:302](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildMissionWatcher.cs#L302) — public static async Task GiveTokensAsync(
- [Messages.cs:2160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/Messages.cs#L2160) — record GuildContributionResultEvent(long Kamas
- [Messages.cs:1605](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/Messages.cs#L1605) — record GuildContributionLeftEvent(int ContributionLeft)

## Identified silent returns
- [guild-contribution-count](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1361) — Only 0 and 1 are accepted; batches 2–5 are rejected.
- [guild-contribution-membership](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1364) — Character missing or not a guild member.
- [guild-contribution-funds](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1365) — Balance below 10,000 kamas.
- [guild-contribution-tier](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1367) — No activity tier chosen.
- [guild-contribution-quota](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1370) — No contributions remaining (store returns -1).

## Data and persistence
One unit costs 10,000 personal kamas and grants 10 guild kamas, 10 tokens and 100 activity points (caps apply). At most 5 units weekly; Tuesday reset via WeekOf. Confirm live SQLite schema and pre/post values; do not modify the database to bypass the allowance.

[`GuildContributions`](../../sql-v217/tables/guildcontributions.md) · [`Guilds`](../../sql-v217/tables/guilds.md) · [`Characters`](../../sql-v217/tables/characters.md) · [`GuildMembers`](../../sql-v217/tables/guildmembers.md) · [`GuildActivityWeeks`](../../sql-v217/tables/guildactivityweeks.md) · [`GuildTokenWeeks`](../../sql-v217/tables/guildtokenweeks.md)

[GuildStore.cs:1079](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1079) · [GuildStore.cs:1088](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1088) · [GuildStore.cs:1084](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1084) · [GuildActivity.cs:251](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L251) · [GuildActivity.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L97)

## Evidence to collect
Compare 1 and MAX with a selected activity tier and enough kamas; collect exact client, decoded count, allowance and balances before/after. If the handler never receives the request, diagnose the protocol. A screenshot does not establish the packet.

## Proposed minimal fix
Proposed fix (not present at the pinned commit): normalize 0→1, validate 1…5 and remaining allowance, check total cost, update allowance and guild credit in one transaction, scale points/tokens while preserving caps. Verify the aggregated result Kamas field against a real client capture. Character save and reward operations remain separate in the minimal patch.

## Existing tests (read, not run)
Historical test rejects 2; adapt only that expectation. Add MAX=4 after one unit, no debit for insufficient funds/allowance, negative/out-of-range values, persistence, reset and caps. No C# or client test executed in this card.
- [GuildRequestTests.cs:263](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildRequestTests.cs#L263) — public async Task Tier_preserves_both_lists_and_reply_uid_and_unsupported_counts_do_not_charge(
- [GuildStateFlowTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildStateFlowTests.cs#L169) — public async Task Contribution_keeps_result_then_typed_allowance_then_milestone_header
- [GuildTests.cs:482](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildTests.cs#L482) — public void Contributions_feed_the_guild_kamas_and_the_shop_spends_them(
- [GuildActivityTests.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildActivityTests.cs#L94) — public void Activity_gives_tokens_points_and_milestones(
- [ReviewedCandidateMappingsTests.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/ReviewedCandidateMappingsTests.cs#L121) — public void Contribution_counter_moves_from_tag_two_to_tag_three(

## Limits
Static source evidence only; no live data, client capture, game execution or compiled verification. [JSON](../cards/diag-guild-contribution.json) · [silent-return catalogue](../silent-rejects.json).
