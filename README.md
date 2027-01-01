# JondoEmu-Docs

## V219 — Debug : contributions de guilde et retours silencieux

Commencer par [llms.txt](public/llms.txt), puis **un seul index** : [FR](public/docs/ai/debug-v219/index-fr.md) · [EN](public/docs/ai/debug-v219/index-en.md) · [ES](public/docs/ai/debug-v219/index-es.md). Le nouveau diagnostic MAX renvoie directement au guard et aux tests du commit audité. V216/V217/V218 restent disponibles. [Périmètre](public/docs/ai/debug-v219/status.md).


## Déboguer JondoEmu avec DeepSeek, ChatGPT ou une autre IA (V216)

**Commencer ici :** [AI entry point](public/llms.txt) · [FR](public/docs/ai/debug-v216/index-fr.md) · [EN](public/docs/ai/debug-v216/index-en.md) · [ES](public/docs/ai/debug-v216/index-es.md).

Donnez à l'IA ce dépôt et le dépôt amont. Utilisez l'accès aux liens si le modèle le permet. Exemple de prompt :

```text
Utilise JondoEmu-Docs comme point d'entrée : https://bravoooo32.github.io/JondoEmu-Docs/llms.txt (ou https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/llms.txt). Le code source est https://github.com/Keka-Bron/JondoEmu. Lis un seul index puis une fiche adaptée. Vérifie le code du commit exact de mon serveur, les données, les dépendances et les tests avant de proposer un correctif minimal. Distingue faits, hypothèses et tests non exécutés. N'invente ni méthodes ni résultats. Si tu ne peux pas accéder aux liens, dis-le et demande seulement les fichiers nécessaires.

Mon problème : [décrire ici]
```

V216 réutilise les fiches V212/V213 et échantillonne les relations V215 Pass 2 (43/43 projets éligibles, aucune erreur de reconstruction). Voir [couverture et limites](public/docs/ai/debug-v216/status.md). Les fiches historiques restent disponibles; les tests n'ont pas été exécutés et les économies n'ont pas encore été mesurées.

## Historique (V214 et antérieur)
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
