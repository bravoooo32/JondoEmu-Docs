# Aportación de kamas al gremio: MAX / confirmar no hace nada

**V219 · 41ae9815d52d44d9ccd346810010acb5da96aea5 · source-reviewed-runtime-unverified**

## Causa verificada (estática)
MAX selecciona varias unidades (ejemplo: 4 unidades = 40 000 kamas), pero Confirmar no hace nada. En el commit auditado, cualquier cantidad distinta de 0 o 1 retorna sin respuesta de éxito. La prueba existente exige rechazar 2. Falta capturar la solicitud real del cliente.

[GuildHandler.ContributeAsync / ContributionCount](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1361)

## Ruta del código
Solicitud tipada → despacho → validaciones → cuota y saldo del gremio → guardado del personaje → actividad, fichas y eventos de respuesta. La primera condición rechaza el lote antes de modificar el estado.

- [InteractionMessages.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/InteractionMessages.cs#L17) — record GuildContributionRequest(int ContributionCount)
- [GuildDispatch.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GuildDispatch.cs#L35) — case GuildContributionRequest contribution:
- [GuildHandler.cs:1358](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1358) — public static async Task ContributeAsync(
- [GuildStore.cs:1104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1104) — public static int Contribute(long characterId, long guildId)
- [DatabaseManager.cs:3320](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3320) — internal static void SaveCharacter(SessionState state)
- [GuildActivity.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L236) — public static Credited Credit(
- [GuildMissionWatcher.cs:302](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildMissionWatcher.cs#L302) — public static async Task GiveTokensAsync(
- [Messages.cs:2160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/Messages.cs#L2160) — record GuildContributionResultEvent(long Kamas
- [Messages.cs:1605](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/Messages.cs#L1605) — record GuildContributionLeftEvent(int ContributionLeft)

## Retornos silenciosos identificados
- [guild-contribution-count](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1361) — Solo se admite 0 o 1; los lotes de 2 a 5 se rechazan.
- [guild-contribution-membership](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1364) — Personaje ausente o sin gremio.
- [guild-contribution-funds](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1365) — Saldo inferior a 10 000 kamas.
- [guild-contribution-tier](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1367) — Sin tramo de actividad elegido.
- [guild-contribution-quota](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1370) — Sin aportaciones restantes (el almacén devuelve -1).

## Datos y persistencia
Una unidad cuesta 10 000 kamas personales y da 10 kamas de gremio, 10 fichas y 100 puntos de actividad (con límites). Máximo 5 unidades semanales; reinicio el martes mediante WeekOf. Confirmar esquema SQLite real y valores antes/después; no modificar la base para eludir la cuota.

[`GuildContributions`](../../sql-v217/tables/guildcontributions.md) · [`Guilds`](../../sql-v217/tables/guilds.md) · [`Characters`](../../sql-v217/tables/characters.md) · [`GuildMembers`](../../sql-v217/tables/guildmembers.md) · [`GuildActivityWeeks`](../../sql-v217/tables/guildactivityweeks.md) · [`GuildTokenWeeks`](../../sql-v217/tables/guildtokenweeks.md)

[GuildStore.cs:1079](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1079) · [GuildStore.cs:1088](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1088) · [GuildStore.cs:1084](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1084) · [GuildActivity.cs:251](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L251) · [GuildActivity.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L97)

## Evidencia necesaria
Comparar 1 y MAX con actividad elegida y saldo suficiente; recopilar cliente exacto, cantidad decodificada, cuota y saldos antes/después. Si la solicitud no llega al handler, diagnosticar protocolo. La captura de pantalla no prueba el paquete.

## Corrección mínima propuesta
Corrección propuesta (no presente en el commit fijado): normalizar 0→1, validar 1…5 y cuota restante, verificar coste total, actualizar cuota y crédito de gremio en una transacción, multiplicar puntos/fichas conservando límites. Verificar el campo Kamas del resultado agregado con una captura real. El guardado del personaje y las recompensas siguen siendo operaciones separadas en el parche mínimo.

## Pruebas existentes (leídas, no ejecutadas)
La prueba histórica rechaza 2; adaptar solo esa expectativa. Añadir MAX=4 tras una unidad, rechazo sin débito por saldo/cuota insuficiente, negativos/fuera de rango, persistencia, reinicio y límites. No se ejecutó ninguna prueba C# ni de cliente.
- [GuildRequestTests.cs:263](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildRequestTests.cs#L263) — public async Task Tier_preserves_both_lists_and_reply_uid_and_unsupported_counts_do_not_charge(
- [GuildStateFlowTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildStateFlowTests.cs#L169) — public async Task Contribution_keeps_result_then_typed_allowance_then_milestone_header
- [GuildTests.cs:482](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildTests.cs#L482) — public void Contributions_feed_the_guild_kamas_and_the_shop_spends_them(
- [GuildActivityTests.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildActivityTests.cs#L94) — public void Activity_gives_tokens_points_and_milestones(
- [ReviewedCandidateMappingsTests.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/ReviewedCandidateMappingsTests.cs#L121) — public void Contribution_counter_moves_from_tag_two_to_tag_three(

## Límites
Static source evidence only; no live data, client capture, game execution or compiled verification. [JSON](../cards/diag-guild-contribution.json) · [silent-return catalogue](../silent-rejects.json).
