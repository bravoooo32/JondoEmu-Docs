# Combats, sorts et effets

Identifier le moteur de combat, les effets et l’expérience.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Moteur et données
La documentation officielle décrit un moteur commun aux types de combat et un système d’effets piloté par les données des sorts. Dans le code Unity, les points d’entrée comprennent EffectEngine, EffectTable, SpellTable et FightInvariants ; les échanges sont traités via FightProtocol.

## Repères techniques
| Composant | Examiner pour |
| --- | --- |
| EffectEngine.cs | Résolution des effets |
| EffectTable.cs / SpellTable.cs | Chargement des données d’effets et sorts |
| FightProtocol.cs | Messages de combat |
| CombatExperience.cs | Calcul de l’expérience |
| FightInvariants.cs | Invariants de combat |

## Vérifier une mécanique
Le README distingue les tests automatisés du comportement observé avec le client. Consultez le guide fight.md et la couverture d’effets dans docs/effect-coverage.txt. Le nombre d’effets ou de sorts couvert évolue : ne pas considérer une liste ancienne comme une preuve du comportement actuel.

## Pinned sources
- [README.md:839](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L839)
- [README.md:961](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L961)
- [docs/fight.md:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/fight.md#L10)
- [Jondo.Unity.Server/Managers/EffectEngine.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L1)
- [Jondo.Unity.Server/Managers/CombatExperience.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L1)
- [Jondo.Unity.Server/Network/FightProtocol.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/FightProtocol.cs#L1)
