# Change guilds and permissions

Membership, rank, authorization and client echo.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
GuildHandler.CreateAsync receives GuildCreationValidRequest; GuildStore contains models and packed rights, GuildRankRights.Decode interprets rights. Network dispatchers and GuildDispatchTests/GuildRankTests round out the path.

## Where to change
Identify exact action (invite, rank, chest, hall) and permission checks. Change actual business service and rights model as needed; do not bypass Decode or role checks through a network response.

## Diagnosis and invariants
Test owner, authorized member, denied member, non-member and other-player refresh. Check persisted rights after restart.

## Tests to run
GuildDispatchTests, GuildRankTests, GuildStateTests and AllianceRankTests if alliances are affected.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~GuildDispatchTests|FullyQualifiedName~GuildRankTests|FullyQualifiedName~GuildStateTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Handlers/GuildHandler.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L72)
- [Jondo.Unity.Server/Managers/GuildStore.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L73)
- [Jondo.Unity.Server/Managers/GuildRankRights.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRankRights.cs#L12)
- [Jondo.Unity.Server.Tests/GuildDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/GuildRankTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildRankTests.cs#L1)
- [Jondo.Unity.Server.Tests/GuildStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildStateTests.cs#L1)
- [Jondo.Unity.Server.Tests/AllianceRankTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/AllianceRankTests.cs#L1)
