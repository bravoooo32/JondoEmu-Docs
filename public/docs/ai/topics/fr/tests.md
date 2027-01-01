# Tests et validation

Séparer les tests du code, les essais du client et les preuves protocolaires.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Suites de tests
Le dépôt sépare plusieurs projets de tests : Jondo.Unity.Tests, Jondo.Unity.Server.Tests, les tests de protocole Connection et Game, ainsi que des tests Wakfu et Dofus2.

```bash
dotnet test Jondo.Unity.Tests -c Release
dotnet test Jondo.Unity.Server.Tests -c Release
dotnet test Jondo.Unity.Protocol.Connection.Tests -c Release
```

## Valider un comportement
Une déclaration C# ne prouve pas qu’une mécanique fonctionne en jeu. Vérifiez le chemin de traitement, les tests associés puis une reproduction sur la version du client compatible. Les captures historiques mentionnées dans docs/README.md ne sont pas distribuées avec le dépôt ; leurs mesures doivent rester attribuées au snapshot auquel elles appartiennent.

## Débogage piloté par IA
Le projet MCP est un outil de développement. Les routes de test du serveur exigent une clé `JONDO_TEST_KEY`. Consultez [MCP et modding](mcp.md) pour les limites de ce mode.

## Pinned sources
- [README.md:1056](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1056)
- [docs/linux-desktop.md:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/linux-desktop.md#L187)
- [docs/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/README.md#L1)
- [docs/mcp.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/mcp.md#L1)
