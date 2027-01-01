# Combate bloqueado al final

**fight-end · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Revisar victoria, oleadas, aliados y combatientes vivos; EndFightAsync y liquidación única. Seguir PlanRewards, resultado individual y vuelta al mapa; ACK de secuencia si abandono. No liquidar dos veces.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:14760 — `private static async Task EndFightAsync(FightInstance fight)`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14762 — `if (!fight.TryClaimSettlement()) return;`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14785 — `return TerminarParaUnoAsync(sesion, fight,`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Combat/FightEndTests.cs:92 — `public async Task A_fight_lost_in_the_bots_turn_waits_for_the_client_to_play_it()`

Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-fight-end.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/fight-end.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/fight-end.md) · [JSON](../graph/fight-end.json). 1 selected roots, 1/1 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/fight-end.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/fight-end.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
