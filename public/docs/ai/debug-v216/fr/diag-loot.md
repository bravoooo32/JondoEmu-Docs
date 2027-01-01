# Drop absent, taux inattendu ou mauvais receveur

**diag-loot · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Un objet ne tombe pas, son taux semble faux ou son attribution est incorrecte.

## À recueillir
- ID du monstre et grade, itemId, quête/conditions, prospection réelle, mode de combat, personnages et paramètres de serveur ; résultat attendu et observé.
- Distinguer aperçu du bestiaire, résultat affiché, inventaire et attribution à un autre personnage.

## Diagnostic / chemin d’exécution
1. Si seul l’aperçu est faux, comparer GroupPreview.ChanceOf à la donnée du grade. Si le tirage manque, vérifier DatabaseManager.DropPercentForGrade et l’autre liste globalDrops (taux commun), conditions et NoProspecting dans RollLoot.
2. Suivre PlanRewards → RollLoot ; contrôler SessionContext du bénéficiaire, ProspectingOf et DropMultiplier ; une probabilité non nulle n’implique pas que l’objet doit tomber sur un essai.
3. Si le tirage contient l’objet mais l’inventaire/écran non, inspecter le plan de récompenses et son attribution dans FightRewards, puis le règlement dans EndFightAsync. Ne pas corriger le tirage si l’écart est après celui-ci.

## Preuves du code source
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91) — ProspectingOf
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112) — DropMultiplier
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) — PlanRewards
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206) — RollLoot
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) — RouteSharedLoot
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) — RollLoot
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346) — DropPercentForGrade
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5357](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5357) — globalDrops
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51) — ChanceOf
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — EndFightAsync

## Données et stockage
—

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md) · [ItemTemplates](../../sql-v217/tables/itemtemplates.md)


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42) — The_array_gives
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34) — Prospecting_belongs

## Limites / invariants
- Reproduire avec données de grade contrôlées, prospection connue et critère vrai/faux ; préférer tests déterministes aux séries aléatoires.
- Deux gagnants : vérifier que les bonus et objets liés à une quête sont attribués au bon personnage, et que le règlement n’est pas doublé.
MonsterDropGradeTests vérifie entre autres le sixième grade ; ProspectingLootTests vérifie que la prospection appartient au joueur qui tire le butin.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-loot.md) · [JSON](../graph/diag-loot.json). 8 selected roots, 9/10 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-loot.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-loot.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
