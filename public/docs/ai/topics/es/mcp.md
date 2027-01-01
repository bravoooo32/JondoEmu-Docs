# MCP y herramientas de prueba

Herramientas de desarrollo para agentes de IA.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Jondo.Unity.Mcp
Es un servidor MCP sobre stdio para dirigir un entorno de desarrollo. La guía oficial indica que no se incluye en las publicaciones.

| Dominio | Ejemplos documentados |
| --- | --- |
| Servidor | server_start, server_logs, run_tests |
| Sesión sin cliente | headless_connect, game_*, fight_* |
| Cliente real | client_screenshot, client_click, client_ui |

## Seguridad del modo de prueba
Las rutas /api/test/* requieren JONDO_TEST_KEY. No las active en producción. Utilice datos aislados para desarrollar.

## Documentación para agentes
El portal incluye llms.txt, llms-full.txt e índices JSON. Estos recursos documentales no conectan con el servidor MCP.

## Pinned sources
- [docs/mcp.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/mcp.md#L1)
- [Jondo.Unity.Mcp/Program.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/Program.cs#L1)
- [Jondo.Unity.Mcp/ServerTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/ServerTools.cs#L1)
- [Jondo.Unity.Mcp/ClientTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/ClientTools.cs#L1)
- [Jondo.Unity.Mcp/PlayTools.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Mcp/PlayTools.cs#L1)
