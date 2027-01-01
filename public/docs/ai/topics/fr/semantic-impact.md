# Impact sémantique du code

Relations résolues par Roslyn, usages, écritures et appels directs.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Rechercher un symbole
L’index ci-dessous combine Roslyn et les déclarations de l’AST. La liaison s’appuie sur les sources compilables, les paramètres MSBuild évalués, les références NuGet restaurées et les sources générées déjà présentes (profil par défaut). Le compilateur est reconstruit en lecture seule : aucun analyseur ni générateur n’est exécuté. Les diagnostics sont conservés. Une relation liée n’est pas une preuve d’exécution dynamique.

See structured index: index/knowledge.sqlite

## Recherche pour une IA
Dans le pack V3, utilisez `python impact.py RollLoot --depth 2` pour retrouver les relations entrantes, sortantes et les tests candidats. Distinguez une cible en source d’une cible liée à un assembly puis raccordée par identifiant de documentation. Les cas non raccordés restent dans la base. Les appels dynamiques, la réflexion et les branches d’autres profils nécessitent une vérification complémentaire.

## Pinned sources
- [AGENTS.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L1)
- [Directory.Build.props:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Directory.Build.props#L16)
