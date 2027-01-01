# Add an administrator command

Registration, permission checks, dispatch, response and negative test.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
CommandHandler defines Uso, HaceFalta and Names, followed by TryHandleAsync dispatch. Staff commands also use CommandHandler.Admin.cs. .item dispatches to ItemAsync. RegisterModCommand is an extension path.

## Where to change
Choose a mod via the contract RegisterCommand, or a built-in command with matching usage, minimum role, category and dispatch. Reuse existing services; do not bypass role checks.

## Diagnosis and invariants
Test unknown command, insufficient role, missing/invalid arguments, success and no mutation on refusal. For .item verify actor and inventory mutation service. Check localized replies.

## Tests to run
AdminCommandTests and RolledItemCapTests. For mods also see ServerModLoaderTests (different project).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AdminCommandTests|FullyQualifiedName~RolledItemCapTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L48)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:126](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L126)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:271](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L271)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:326](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L326)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:482](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L482)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:1182](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L1182)
- [Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs#L164)
- [Jondo.Unity.Contract/IServerMod.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L89)
- [Jondo.Unity.Tests/Commands/AdminCommandTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Commands/AdminCommandTests.cs#L1)
