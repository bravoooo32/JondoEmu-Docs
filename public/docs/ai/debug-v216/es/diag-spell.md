# Hechizo rechazado, daño o efecto incorrecto

[Effects V218](../../effects-v218/index-es.md) · [Crear un hechizo / mod](../../effects-v218/mod-es.md)

**diag-spell · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
Un hechizo no se lanza, cuesta PA incorrectos o aplica otro efecto.

## Recopilar
- spellId, grado, clase, lanzador, objetivo/celda, PA/estados/alcance, normal o crítico, combate y perfil.
- Determinar si se rechaza la petición, es incorrecto el estado servidor o solo el evento visible.

## Diagnóstico / flujo
1. Seguir GameNodeProxy → FightHandler.HandleLiveRequestAsync → CastAsync: comprobar combate actual, fase/turno, reglas y coste. No desactivar validaciones.
2. Si el lanzamiento funciona leer SpellEffects.De/Criticos (grado y filas), SpellModifiers y EffectEngine. Distinguir datos erróneos de una regla general que afecta varios hechizos.
3. Si PV, estados o PA del servidor son correctos pero no la pantalla, inspeccionar CombatActions y mensaje de red en lugar de la fórmula.

## Evidencia del código
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:1040](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L1040) — GameActionFightCastRequest
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159) — HandleLiveRequestAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817) — CastAsync
- [Jondo.Unity.Server/Managers/SpellEffects.cs:520](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520) — De(
- [Jondo.Unity.Server/Managers/SpellEffects.cs:523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L523) — Criticos
- [Jondo.Unity.Server/Managers/EffectEngine.cs:3284](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L3284) — Resolver(
- [Jondo.Unity.Server/Managers/SpellModifiers.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellModifiers.cs#L40) — SpellModifiers
- [Jondo.Unity.Server/Network/CombatActions.cs:7](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CombatActions.cs#L7) — CombatActions

## Datos y persistencia
—


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs#L32) — The_flat_reduction
- [Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellModifierTests.cs#L111) — The_AP_cost

## Límites / invariantes
- Lanzamiento válido/inválido, normal/crítico, objetivo/celda, PA y alcance; verificar estado y evento.
- Para fórmula compartida añadir regresión con otro hechizo que usa ese efecto.
SpellDamageOrderTests comprueba orden de reducciones y bonificaciones; SpellModifierTests cubre modificadores de PA y críticos.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-spell.md) · [JSON](../graph/diag-spell.json). 6 selected roots, 6/8 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-spell.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-spell.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
