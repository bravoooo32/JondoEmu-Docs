# Combate bloqueado al final o sin pantalla de resultados

**diag-fight-end · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
El último enemigo muere o se declara derrota, pero el jugador sigue en combate, no recibe resultados o no vuelve al mapa.

## Recopilar
- fightId, tipo y reglas, turno, equipos vivos, oleadas, estado, resultado esperado, último evento y posible ACK; cliente y commit.
- Distinguir combate aún activo, liquidación reclamada, resultado ausente, retorno incompleto y grupo sin reponer.

## Diagnóstico / flujo
1. Comprobar reglas de victoria y combatientes vivos; combates especiales (supervivencia, aliado protegido, oleadas) no siempre terminan al último enemigo visible. Inspeccionar entradas EndFightAsync con impact.py.
2. Si se llamó EndFightAsync comprobar TryClaimSettlement sin eludir protección. Seguir PlanRewards y TerminarParaUnoAsync por participante y SpectatorsSeeTheEndAsync. Comparar ganadores/perdedores.
3. Si hay resultados pero jugador bloqueado, inspeccionar BackOnTheMapAsync, FightOffTheMapAsync y FightOverForTheWorldAsync. En rendición comprobar confirmación de secuencia de muerte antes de resultados.

## Evidencia del código
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — EndFightAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14762](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14762) — TryClaimSettlement
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14773) — PlanRewards
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14785](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14785) — TerminarParaUnoAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14796](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14796) — BackOnTheMapAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14799](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14799) — FightOffTheMapAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14809](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14809) — FightOverForTheWorldAsync

## Datos y persistencia
—


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L25) — A_survival_fight
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L92) — A_fight_lost
- [Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs#L34) — Surrender_results_stay_pending

## Límites / invariantes
- Probar victoria, derrota y rendición con dos participantes, además de reglas especiales si procede. Verificar resultado y premio únicos, audiencia y retorno.
- No forzar segunda liquidación para arreglar pantalla ausente.
FightEndTests cubre supervivencia y derrota en turno de bots; FightAbandonmentTests verifica que resultados esperan confirmación de secuencia de muerte.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-fight-end.md) · [JSON](../graph/diag-fight-end.json). 2 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-fight-end.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-fight-end.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
