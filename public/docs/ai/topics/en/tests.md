# Testing and validation

Distinguish source tests, real-client trials and protocol evidence.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Test suites
The repository separates Jondo.Unity.Tests, Jondo.Unity.Server.Tests, Connection and Game protocol tests, plus Wakfu and Dofus2 tests.
```bash
dotnet test Jondo.Unity.Tests -c Release
dotnet test Jondo.Unity.Server.Tests -c Release
dotnet test Jondo.Unity.Protocol.Connection.Tests -c Release
```

## Validate behavior
A C# declaration does not prove a feature works in-game. Check the execution path, associated tests and a reproduction with a matching client. The historic captures described in docs/README.md are not distributed with the repository; measurements are snapshot-specific.

## AI-assisted debugging
The MCP project is a development tool. Server test routes require JONDO_TEST_KEY. See [MCP tools](mcp.md).

## Pinned sources
- [README.md:1056](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1056)
- [docs/linux-desktop.md:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/linux-desktop.md#L187)
- [docs/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/README.md#L1)
- [docs/mcp.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/mcp.md#L1)
