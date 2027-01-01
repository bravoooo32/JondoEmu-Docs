# Crear un hechizo especial o mod de servidor

Distingue un efecto nuevo, un hechizo nuevo con efecto existente y modificar un hechizo existente. Recoge objetivo, coste, alcance, zona, acceso, estados y cliente.

1. Busca por intención o EffectId; para muerte instantánea abre 141. No reescribas los daños globales.
2. Define ID/grado y reglas en SpellLevels: SpellEffects lee y guarda en caché las filas normales/críticas. Para cuerpo a cuerpo prueba zona puntual, máscara enemiga, sin demora y alcance 1 no ampliable, incluyendo modificadores/portales.
3. Comprueba concesión, permisos y barra: FightSpellLayout publica la barra; LearnedSpells guarda hechizos aprendidos. El cliente debe conocer el ID nuevo y presentación; SQL no garantiza la interfaz.
4. Distingue un prototipo local modificando un hechizo existente de un ID nuevo registrado en servidor y cliente.
5. El contrato público no ofrece un registro de hechizos ni hook general de lanzamiento/daño. Si hace falta diseña una extensión explícita con validación y limpieza, no inventes una API existente.
6. Prueba distancia 1 permitida, 2 rechazada, aliado/casilla vacía, PA, estados, muerte/fin, permisos, desactivación, caché y regresión.

## Evidence / preuves / evidencias
- [Public mod capability matrix](mod-capabilities.md) | [JSON](mod-capabilities.json)
- [Effect 141](effects/141.md) | [SpellLevels](../sql-v217/tables/spelllevels.md) | [Spells](../sql-v217/tables/spells.md) | [CharacterLearnedSpells](../sql-v217/tables/characterlearnedspells.md)
- [Spell casting route](../debug-v216/es/spell-cast.md) | [server mod guide](../topics/es/add-server-mod.md)
- [IServerModHost](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L52) | [ServerModLoader services and hook validation](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L672)
- [SpellEffects.Write / AddSource](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L380) (engine-side API, not public mod contract) | [FightSpellLayout.Current](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FightSpellLayout.cs#L31) | [LearnedSpells.Learn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/LearnedSpells.cs#L144)
- [EffectEngine.MataAlObjetivo](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L2946) | [FightHandler.CastAsync](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817) | [AdminSpellTests](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/AdminSpellTests.cs#L19)

Ruta 141 verificada de forma estática; no se compiló mod ni se ejecutaron pruebas de juego.
