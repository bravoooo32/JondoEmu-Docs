# Cambiar experiencia de combate

Localizar reparto, bonos, límites y pago.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
FightHandler.PlanRewards (FightRewards.cs) prepara recompensas; CombatExperience.Share calcula la parte y WithCharacterBonus aplica bonos. El plan aplica ExperienceBonusPercent, Almanax y ExperienceLimit.ApplyFor.

## Dónde modificar
Para tasa global, revisar ServerSettings.ExperienceBonusPercent y WithBonus. Para fórmula, modificar CombatExperience y pruebas; no alterar tabla de niveles para cambiar ganancias.

## Diagnóstico e invariantes
Registrar XP base, grupo, nivel, bonos y límite; verificar orden y redondeo. Separar combates normales, sueños y Koliseo: hay ramas distintas. No duplicar bonos.

## Pruebas a ejecutar
CombatExperienceTests y ExperienceLimitTests. Leer docs/combat-experience.md; cubrir bono cero, límite y grupo.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~CombatExperienceTests|FullyQualifiedName~ExperienceLimitTests"
```

Comando propuesto; no ejecutado aquí.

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
