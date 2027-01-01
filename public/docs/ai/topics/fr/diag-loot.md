# Drop absent, taux inattendu ou mauvais receveur

Un objet ne tombe pas, son taux semble faux ou son attribution est incorrecte.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- ID du monstre et grade, itemId, quête/conditions, prospection réelle, mode de combat, personnages et paramètres de serveur ; résultat attendu et observé.
- Distinguer aperçu du bestiaire, résultat affiché, inventaire et attribution à un autre personnage.
## Arbre de diagnostic — vérifier dans cet ordre
1. Si seul l’aperçu est faux, comparer GroupPreview.ChanceOf à la donnée du grade. Si le tirage manque, vérifier DatabaseManager.DropPercentForGrade et l’autre liste globalDrops (taux commun), conditions et NoProspecting dans RollLoot.
2. Suivre PlanRewards → RollLoot ; contrôler SessionContext du bénéficiaire, ProspectingOf et DropMultiplier ; une probabilité non nulle n’implique pas que l’objet doit tomber sur un essai.
3. Si le tirage contient l’objet mais l’inventaire/écran non, inspecter le plan de récompenses et son attribution dans FightRewards, puis le règlement dans EndFightAsync. Ne pas corriger le tirage si l’écart est après celui-ci.
## Validation et invariants
- Reproduire avec données de grade contrôlées, prospection connue et critère vrai/faux ; préférer tests déterministes aux séries aléatoires.
- Deux gagnants : vérifier que les bonus et objets liés à une quête sont attribués au bon personnage, et que le règlement n’est pas doublé.
## Précédent documenté
MonsterDropGradeTests vérifie entre autres le sixième grade ; ProspectingLootTests vérifie que la prospection appartient au joueur qui tire le butin.
## Outils de recherche pour l’IA
```bash
python impact.py RollLoot --depth 2
python impact.py PlanRewards --depth 2
python impact.py DropPercentForGrade --depth 2
python impact.py ChanceOf --depth 2
python impact.py RouteSharedLoot --depth 2
```
## Tests candidats, non exécutés ici
- `MonsterDropGradeTests` — `Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42`
- `ProspectingLootTests` — `Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~MonsterDropGradeTests|FullyQualifiedName~ProspectingLootTests"
```
## Guides associés
- [Modifier les drops et la prospection](change-loot.md)
- [Déboguer une fuite de contexte joueur](debug-session.md)
- [Combat bloqué à la fin, écran de résultat absent](diag-fight-end.md)

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5357](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5357)
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42)
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34)
