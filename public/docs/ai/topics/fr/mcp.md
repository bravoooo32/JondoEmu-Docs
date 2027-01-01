# MCP et outils de test

Outils de développement destinés aux agents IA.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Jondo.Unity.Mcp
Ce projet est un serveur MCP sur stdio pour piloter un environnement de développement. Il n’est pas publié avec les releases selon docs/mcp.md.

| Domaine | Exemples documentés |
| --- | --- |
| Serveur | server_start, server_logs, run_tests |
| Session sans client | headless_connect, game_*, fight_* |
| Client réel | client_screenshot, client_click, client_ui |

## Sécurité du mode test
Les routes /api/test/* requièrent JONDO_TEST_KEY et ne doivent pas être activées pour exploiter un serveur de production. Les manipulations de développement doivent utiliser des données isolées.

## Documentation pour agents
Le présent portail fournit [llms.txt](/llms.txt), [llms-full.txt](/llms-full.txt) et des index JSON. Ces ressources documentaires ne constituent pas une connexion au serveur MCP.

## Pinned sources
- [docs/mcp.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/mcp.md#L1)
- [Jondo.Unity.Mcp/Program.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/Program.cs#L1)
- [Jondo.Unity.Mcp/ServerTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/ServerTools.cs#L1)
- [Jondo.Unity.Mcp/ClientTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/ClientTools.cs#L1)
- [Jondo.Unity.Mcp/PlayTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/PlayTools.cs#L1)
