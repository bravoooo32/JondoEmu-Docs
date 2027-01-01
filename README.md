# JondoEmu-Docs

Documentation technique communautaire (non officielle) pour **JondoEmu**, publiée sous forme de site statique via **GitHub Pages**. Elle sert de base de connaissances consultable par des humains **et** par des intelligences artificielles.

## À quoi ça sert ?

- **Pour les humains** : comprendre l'architecture, les méthodes et les impacts des versions de JondoEmu (V212, V213, V214…), avec des rapports d'audit et des index de méthodes.
- **Pour les IA** : fournir un point d'entrée structuré (`llms.txt`) et des invites prêtes à l'emploi pour interroger la documentation de manière fiable.

## Comment l'utiliser ?

### Côté humain
1. Consulter le site publié (GitHub Pages) et naviguer dans les rapports (`V214-REPORT.md`, `AUDIT.md`) et les index de méthodes.
2. Pour une nouvelle installation, déployer d'abord les versions complètes **V212** et **V213**, car la V214 est un **overlay** (correctif), pas un site autonome.

### Côté IA
1. Suivre le guide « How to use with AI » et copier l'une des invites prêtes à l'emploi.
2. Commencer par `public/llms.txt`, puis utiliser un index rapide V213 et une fiche ; pour les impacts et changements, consulter `public/docs/ai/impact/README.md`.

## Limitations importantes

- **12 638 méthodes indexées** et **1 531 références documentaires** en overlap : cela ne garantit pas une couverture fonctionnelle complète.
- L'index Roslyn de la V214 contient **1 021 erreurs de diagnostic** ; les relations et méthodes ne reflètent pas une couverture d'exécution réelle.
- Le déploiement de la V214 est encore en attente.
- **API locale et MCP** ne sont **pas hébergés** par ce site statique ; ils sont distribués séparément.

## Licence

La notice MIT amont est conservée. Aucune nouvelle licence n'est attribuée à la documentation originale sans l'approbation du propriétaire.