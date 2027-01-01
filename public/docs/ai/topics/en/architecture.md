# System architecture

Overview of processes, libraries and data.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Components
Launcher, Server and Studio are separate executables. The server references protocol, world, contract and other game-client projects. Studio is a content editor, not a game server.

See structured index: architecture.md

## Module boundaries
| Project | Identifiable responsibility |
| --- | --- |
| Jondo.Unity.Server | Server execution, handlers, networking, managers |
| Jondo.Unity.Core | Shared paths, ports, versions |
| Jondo.Unity.Contract | Shared contract, roles and mod interfaces |
| Jondo.Unity.World | Content, maps, quests, combat |
| Jondo.Unity.Protocol.* | Messages and protocol conversions |
| Jondo.Unity.Launcher | Client launch and launcher services |
| Jondo.Unity.Studio | World content editing |
| Jondo.Wakfu.Server | Wakfu server implementation |

## Server startup
Program.cs's StartServicesAndWaitAsync loads databases and initializes managers including dungeons, maps, experience, spells, effects, professions and interactives. See [sessions](sessions.md).

## Pinned sources
- [Jondo.Unity.Server/Jondo.Unity.Server.csproj:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Jondo.Unity.Server.csproj#L55)
- [Jondo.Unity.Server/Program.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L125)
- [Jondo.Unity.Contract/Contract.cs:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Contract.cs#L6)
- [docs/decoupling.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/decoupling.md#L1)
- [README.md:1100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1100)
