# Couverture et tests réellement exécutés

Résultats de tests, limitations par projet et diagnostics de compilation reconstruite.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Tests réalisés
Les résultats ci-dessous proviennent des tests xUnit effectivement exécutés sur le commit analysé avec .NET 10. Les suites non exécutées ne sont pas déclarées réussies. Les tests du serveur avec Avalonia ont été interrompus avant un résultat : une tentative de télémétrie externe a été bloquée. Aucun client de jeu n’a été lancé.

See structured index: index/test-audit.json

## Limites de l’analyse
L’AST reste exhaustif par fichiers, mais la reconstruction Roslyn concerne les projets .NET 10 dont les dépendances ont été restaurées. Les erreurs listées portent sur cette compilation reconstruite, pas nécessairement sur une compilation normale. Les profils 3.8 disposent de correspondances explicites mais ne sont pas compilés ni testés ici.

## Pinned sources
- [AGENTS.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L1)
- [Jondo.Unity.Protocol.Connection.Tests/Jondo.Unity.Protocol.Connection.Tests.csproj:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Connection.Tests/Jondo.Unity.Protocol.Connection.Tests.csproj#L1)
- [Jondo.Unity.Protocol.Game.Tests/Jondo.Unity.Protocol.Game.Tests.csproj:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/Jondo.Unity.Protocol.Game.Tests.csproj#L1)
