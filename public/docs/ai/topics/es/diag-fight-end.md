# Combate bloqueado al final o sin pantalla de resultados

El último enemigo muere o se declara derrota, pero el jugador sigue en combate, no recibe resultados o no vuelve al mapa.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- fightId, tipo y reglas, turno, equipos vivos, oleadas, estado, resultado esperado, último evento y posible ACK; cliente y commit.
- Distinguir combate aún activo, liquidación reclamada, resultado ausente, retorno incompleto y grupo sin reponer.
## Árbol de diagnóstico — comprobar en este orden
1. Comprobar reglas de victoria y combatientes vivos; combates especiales (supervivencia, aliado protegido, oleadas) no siempre terminan al último enemigo visible. Inspeccionar entradas EndFightAsync con impact.py.
2. Si se llamó EndFightAsync comprobar TryClaimSettlement sin eludir protección. Seguir PlanRewards y TerminarParaUnoAsync por participante y SpectatorsSeeTheEndAsync. Comparar ganadores/perdedores.
3. Si hay resultados pero jugador bloqueado, inspeccionar BackOnTheMapAsync, FightOffTheMapAsync y FightOverForTheWorldAsync. En rendición comprobar confirmación de secuencia de muerte antes de resultados.
## Validación e invariantes
- Probar victoria, derrota y rendición con dos participantes, además de reglas especiales si procede. Verificar resultado y premio únicos, audiencia y retorno.
- No forzar segunda liquidación para arreglar pantalla ausente.
## Precedente documentado
FightEndTests cubre supervivencia y derrota en turno de bots; FightAbandonmentTests verifica que resultados esperan confirmación de secuencia de muerte.
## Herramientas de búsqueda IA
```bash
python impact.py EndFightAsync --depth 2
python impact.py TryClaimSettlement --depth 2
python impact.py TerminarParaUnoAsync --depth 2
python impact.py BackOnTheMapAsync --depth 2
python impact.py FightOverForTheWorldAsync --depth 2
```
## Pruebas candidatas, no ejecutadas aquí
- `FightEndTests` — `Jondo.Unity.Tests/Combat/FightEndTests.cs:25`
- `FightEndTests` — `Jondo.Unity.Tests/Combat/FightEndTests.cs:92`
- `FightAbandonmentTests` — `Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~FightAbandonmentTests|FullyQualifiedName~FightEndTests"
```
## Guías relacionadas
- [Combate, hechizos y efectos](combat.md)
- [Botín ausente, tasa inesperada o receptor incorrecto](diag-loot.md)
- [Personaje invisible o fantasma tras cambiar de mapa](diag-player-presence.md)

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14762](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14762)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14773)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14785](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14785)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14796](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14796)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14799](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14799)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14809](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14809)
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L25)
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L92)
- [Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs#L34)
