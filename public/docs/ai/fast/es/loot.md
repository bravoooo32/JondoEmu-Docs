# Botín / drop ausente

Comparar vista previa, tasa de grado, condiciones, globalDrops y NoProspecting. PlanRewards → RollLoot con contexto receptor; luego entrega e inventario. Probabilidad no nula no garantiza botín; no aumentar globalmente.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:15874 — `private static Dictionary<int, int> RollLoot(FightInstance fight, int extra,`
- Jondo.Unity.Server/Handlers/FightRewards.cs:206 — `else using (SessionContext.Push(session)) loot = RollLoot(fight, bonus.Drop, perfect, own);`
- Jondo.Unity.Server/Managers/DatabaseManager.cs:5346 — `internal static double DropPercentForGrade(System.Text.Json.JsonElement drop, int gradeIndex)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34 — `public void Prospecting_belongs_to_the_player_who_rolls_the_loot()`

Datos: world.db: MonsterTemplates, CharacterItems.

Guía detallada V212: [V212](../../topics/es/diag-loot.md).

[Impacto V214 (opcional)](../../impact/topics/loot.json).
