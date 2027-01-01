# Combate bloqueado al final

Revisar victoria, oleadas, aliados y combatientes vivos; EndFightAsync y liquidación única. Seguir PlanRewards, resultado individual y vuelta al mapa; ACK de secuencia si abandono. No liquidar dos veces.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:14760 — `private static async Task EndFightAsync(FightInstance fight)`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14762 — `if (!fight.TryClaimSettlement()) return;`
- Jondo.Unity.Server/Handlers/FightHandler.cs:14785 — `return TerminarParaUnoAsync(sesion, fight,`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Combat/FightEndTests.cs:92 — `public async Task A_fight_lost_in_the_bots_turn_waits_for_the_client_to_play_it()`

Guía detallada V212: [V212](../../topics/es/diag-fight-end.md).

[Impacto V214 (opcional)](../../impact/topics/fight-end.json).
