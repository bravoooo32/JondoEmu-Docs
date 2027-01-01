# Cambiar un hechizo o efecto

[Effects V218](../../effects-v218/index-es.md) · [Crear un hechizo / mod](../../effects-v218/mod-es.md)

Entrada de combate, validación, datos de efecto, resolución y eventos.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
GameNodeProxy pasa GameActionFightCastRequest a FightHandler.HandleLiveRequestAsync. Lanzamiento a entidad resuelve celda de objetivo vivo; CastAsync recibe celda e ID. SpellEffects.De/Criticos aporta filas; EffectEngine interpreta efectos; CombatActions construye eventos.

## Dónde modificar
Para hechizo concreto localizar ID, grado y EffectId en datos y pruebas. Cambiar regla global EffectEngine solo si todos sus consumidores deben cambiar. Verificar efectos diferidos, disparadores, críticos y orden.

## Diagnóstico e invariantes
Probar coste, objetivo/celda inválida, efecto normal/crítico, disparo diferido si procede y coherencia de estado y eventos. No corregir solo daño mostrado si HP real es erróneo.

## Pruebas a ejecutar
SpellDamageOrderTests, SpellGlyphTests, SpellModifierTests y pruebas de clase/hechizo.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~SpellDamageOrderTests|FullyQualifiedName~SpellGlyphTests|FullyQualifiedName~SpellModifierTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:1040](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L1040)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817)
- [Jondo.Unity.Server/Managers/SpellEffects.cs:520](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520)
- [Jondo.Unity.Server/Managers/EffectEngine.cs:492](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L492)
- [Jondo.Unity.Server/Network/CombatActions.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CombatActions.cs#L9)
- [Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs#L1)
- [Jondo.Unity.Tests/Combat/SpellGlyphTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellGlyphTests.cs#L1)
- [Jondo.Unity.Tests/Combat/SpellModifierTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellModifierTests.cs#L1)
