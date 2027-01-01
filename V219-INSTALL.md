# V219 — Routage des symptômes et retours silencieux

**Installation sur V218** (base locale docs vérifiée au commit 3d65491d9ce34e353e7ebe6d7d92dc43d56ffb80).

1. Extraire cette archive à la racine du dépôt JondoEmu-Docs existant, accepter le remplacement des fichiers inclus, sans effacer les autres fichiers. L'overlay ne contient pas le correctif C#.
2. Examiner les changements dans GitHub Desktop, commit puis push. Le workflow Pages existant publie public/.
3. Vérifier la première ligne de https://bravoooo32.github.io/JondoEmu-Docs/llms.txt : V219. Si Pages renvoie une version plus ancienne, vérifier l'exécution du workflow et la version GitHub public/llms.txt.
4. Fournir l'entrée llms.txt à une IA et demander le bug MAX; lire un seul index (FR/EN/ES ou JSON) puis la fiche spécialisée.

## Apports
- 24 routes (23 héritées inchangées de V216 + une nouvelle), index FR/EN/ES et index machine.
- Fiche trilingue diag-guild-contribution, 5 gardes de rejet silencieux répertoriées, ancres exactes du commit 41ae9815d52d44d9ccd346810010acb5da96aea5, dépendances SQL V217, tests existants et limites.
- Les cartes V216/V217/V218 restent inchangées ; le graphe V215 n'est pas réaudité pour V219. L'état documenté est celui du commit amont avant correctif ; ne pas le présenter comme déployé.
- Pas de benchmark de tokens : taille des index et fiches mesurée en octets UTF-8 ; sélection déterministe testée, pas de test réel du routage par un LLM.
- Périmètre du catalogue de retours silencieux : une méthode seulement, extensible, pas un audit exhaustif du serveur.

## Validation
V219-VALIDATION.json : 27 contrôles d'ancres (incluant répétitions), 124 liens relatifs, 9 requêtes de routage, toutes PASS. Trois fiches localisées. Aucune exécution C# ou client dans cette documentation.

## Régénération

```bash
node tools/build-debug-v219.mjs <upstream-pristine-41ae9815> <docs-V218> <overlay>
node tests/validate-debug-v219.mjs <upstream-pristine-41ae9815> <docs-V218> <overlay>
```

Les chemins du code source pointent vers le SHA documenté, ne jamais utiliser les numéros de ligne sans vérifier si le serveur a un autre SHA. Les atlas antérieurs ne sont pas écrasés par la V219.
