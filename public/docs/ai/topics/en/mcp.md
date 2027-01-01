# MCP and testing tools

Developer tooling for AI agents.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Jondo.Unity.Mcp
This project is an stdio MCP server for driving a development environment. The upstream guide states it is not included in releases.

| Domain | Documented examples |
| --- | --- |
| Server | server_start, server_logs, run_tests |
| Headless session | headless_connect, game_*, fight_* |
| Real client | client_screenshot, client_click, client_ui |

## Test mode security
Routes /api/test/* require JONDO_TEST_KEY. Do not enable them on production servers. Development requires isolated data.

## Agent documentation
This portal includes llms.txt, llms-full.txt and JSON indexes. These documentation resources do not connect to the MCP server.

## Pinned sources
- [docs/mcp.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/mcp.md#L1)
- [Jondo.Unity.Mcp/Program.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/Program.cs#L1)
- [Jondo.Unity.Mcp/ServerTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/ServerTools.cs#L1)
- [Jondo.Unity.Mcp/ClientTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/ClientTools.cs#L1)
- [Jondo.Unity.Mcp/PlayTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/PlayTools.cs#L1)
