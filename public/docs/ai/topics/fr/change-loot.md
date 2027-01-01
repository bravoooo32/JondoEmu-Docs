# Modifier les drops et la prospection

Du taux par grade au tirage, en distinguant aperçu et récompense.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
FightHandler.PlanRewards (FightRewards.cs) appelle FightHandler.RollLoot pour le personnage dans son SessionContext. DatabaseManager.DropPercentForGrade sélectionne le taux par grade ; GroupPreview.ChanceOf calcule un aperçu distinct.

## Où modifier
Pour modifier les taux de base, examiner la ligne de données du monstre et DropPercentForGrade. Pour modifier un multiplicateur ou une exception, lire RollLoot et ses conditions (NoProspecting, PercentDrop). Ne pas changer GroupPreview seul : cela ne change pas le tirage réel.

## Diagnostic et invariants
Comparer le grade, la ligne de drop, les conditions, la prospection et le contexte du receveur. Inspecter séparément l’affichage et le tirage. Tester un drop sans prospection et un drop dépendant du grade ; vérifier que la récompense d’un personnage ne dépend pas de l’acteur d’un autre.

## Tests à exécuter
MonsterDropGradeTests et ProspectingLootTests sont les premiers tests à lire. Ajouter un cas de régression ciblé plutôt qu’une assertion sur un tirage aléatoire non contrôlé.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~ProspectingLootTests|FullyQualifiedName~MonsterDropGradeTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15969](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15969)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346)
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42)
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L25)
