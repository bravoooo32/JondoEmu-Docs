# Hechizo rechazado, daño o efecto incorrecto

Un hechizo no se lanza, cuesta PA incorrectos o aplica otro efecto.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- spellId, grado, clase, lanzador, objetivo/celda, PA/estados/alcance, normal o crítico, combate y perfil.
- Determinar si se rechaza la petición, es incorrecto el estado servidor o solo el evento visible.
## Árbol de diagnóstico — comprobar en este orden
1. Seguir GameNodeProxy → FightHandler.HandleLiveRequestAsync → CastAsync: comprobar combate actual, fase/turno, reglas y coste. No desactivar validaciones.
2. Si el lanzamiento funciona leer SpellEffects.De/Criticos (grado y filas), SpellModifiers y EffectEngine. Distinguir datos erróneos de una regla general que afecta varios hechizos.
3. Si PV, estados o PA del servidor son correctos pero no la pantalla, inspeccionar CombatActions y mensaje de red en lugar de la fórmula.
## Validación e invariantes
- Lanzamiento válido/inválido, normal/crítico, objetivo/celda, PA y alcance; verificar estado y evento.
- Para fórmula compartida añadir regresión con otro hechizo que usa ese efecto.
## Precedente documentado
SpellDamageOrderTests comprueba orden de reducciones y bonificaciones; SpellModifierTests cubre modificadores de PA y críticos.
## Herramientas de búsqueda IA
```bash
python impact.py CastAsync --depth 2
python impact.py HandleLiveRequestAsync --depth 2
python impact.py SpellEffects --depth 2
python impact.py EffectEngine --depth 2
python impact.py SpellModifiers --depth 2
```
## Pruebas candidatas, no ejecutadas aquí
- `SpellDamageOrderTests` — `Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32`
- `SpellModifierTests` — `Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~SpellDamageOrderTests|FullyQualifiedName~SpellModifierTests"
```
## Guías relacionadas
- [Cambiar un hechizo o efecto](change-spell.md)
- [Acción sin respuesta o funciona solo en una versión](diag-protocol.md)

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:1040](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L1040)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817)
- [Jondo.Unity.Server/Managers/SpellEffects.cs:520](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520)
- [Jondo.Unity.Server/Managers/SpellEffects.cs:523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L523)
- [Jondo.Unity.Server/Managers/EffectEngine.cs:3284](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L3284)
- [Jondo.Unity.Server/Managers/SpellModifiers.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellModifiers.cs#L40)
- [Jondo.Unity.Server/Network/CombatActions.cs:7](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CombatActions.cs#L7)
- [Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs#L32)
- [Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellModifierTests.cs#L111)
