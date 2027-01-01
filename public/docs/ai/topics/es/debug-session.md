# Depurar fuga de contexto del jugador

Sesión explícita, fachada ambiental y aislamiento entre personajes.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
GameNodeProxy envuelve el paquete con SessionContext.Push; GameSession.cs define SessionContext. Servicios antiguos leen la fachada ambiental (comentario del proxy); FightRewards activa contexto del receptor para RollLoot.

## Dónde modificar
Localizar lecturas SessionContext.State y métodos con GameSession/SessionState. Preferir actor explícito cuando sea posible; si servicio antiguo lo requiere, usar Push con ámbito correcto.

## Diagnóstico e invariantes
Reproducir con dos cuentas/personajes, acciones intercaladas o recompensas múltiples. Revisar antes/después await, liberación del ámbito, desconexión y otros jugadores. Nunca corregir con actor estático global.

## Pruebas a ejecutar
TrafficSessionIdentityTests y pruebas multijugador del subsistema. Afirmar ambos actores, no solo el resultado del primero.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TrafficSessionIdentityTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:153](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L153)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:492](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L492)
- [Jondo.Unity.Server/Network/GameSession.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L222)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Tests/Diagnostics/TrafficSessionIdentityTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Diagnostics/TrafficSessionIdentityTests.cs#L1)
