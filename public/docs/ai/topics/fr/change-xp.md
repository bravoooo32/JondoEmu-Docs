# Modifier l’expérience de combat

Localiser les parts, les bonus, les limites et le paiement.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
FightHandler.PlanRewards (FightRewards.cs) prépare les récompenses ; CombatExperience.Share calcule la part et WithCharacterBonus applique le bonus. Le plan applique notamment ExperienceBonusPercent puis les bonus Almanax et ExperienceLimit.ApplyFor.

## Où modifier
Pour un taux global, inspecter ServerSettings.ExperienceBonusPercent et WithBonus avant toute modification. Pour la formule, modifier CombatExperience et ses tests ; ne pas modifier la table de niveaux pour changer les gains.

## Diagnostic et invariants
Relever XP de base, groupe, niveau, bonus et limite ; vérifier l’ordre des opérations et les arrondis. Séparer combat classique, songes et Kolizéum : FightRewards a des branches distinctes. Ne pas appliquer le même bonus deux fois.

## Tests à exécuter
CombatExperienceTests, ExperienceLimitTests. Lire docs/combat-experience.md puis couvrir bonus zéro, limite et groupe.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~CombatExperienceTests|FullyQualifiedName~ExperienceLimitTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:223](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L223)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:257](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L257)
- [Jondo.Unity.Server/Managers/CombatExperience.cs:120](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L120)
- [Jondo.Unity.Server/Managers/CombatExperience.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L141)
- [Jondo.Unity.Server/ServerSettings.cs:551](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L551)
- [docs/combat-experience.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/combat-experience.md#L1)
- [Jondo.Unity.Tests/Combat/CombatExperienceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CombatExperienceTests.cs#L1)
- [Jondo.Unity.Tests/Combat/ExperienceLimitTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/ExperienceLimitTests.cs#L1)
