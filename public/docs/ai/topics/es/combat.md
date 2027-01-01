# Combate, hechizos y efectos

Localizar motor de combate, efectos y cálculo de experiencia.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Motor y datos
La documentación oficial describe un motor de combate común y efectos guiados por los datos de hechizos. En Unity, los puntos de entrada incluyen EffectEngine, EffectTable, SpellTable, FightInvariants y FightProtocol.

## Puntos técnicos
| Componente | Examinar para |
| --- | --- |
| EffectEngine.cs | Resolución de efectos |
| EffectTable.cs / SpellTable.cs | Datos de efectos y hechizos |
| FightProtocol.cs | Mensajes de combate |
| CombatExperience.cs | Cálculo de experiencia |
| FightInvariants.cs | Invariantes de combate |

## Verificar una mecánica
El README distingue pruebas automatizadas y comportamiento observado con el cliente. Consulte fight.md y docs/effect-coverage.txt. La cobertura evoluciona con cada revisión; los recuentos antiguos no demuestran el comportamiento actual.

## Pinned sources
- [README.md:839](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L839)
- [README.md:961](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L961)
- [docs/fight.md:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/fight.md#L10)
- [Jondo.Unity.Server/Managers/EffectEngine.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L1)
- [Jondo.Unity.Server/Managers/CombatExperience.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L1)
- [Jondo.Unity.Server/Network/FightProtocol.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/FightProtocol.cs#L1)
