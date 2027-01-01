# Create a custom spell or server mod

Separate a new effect, a new spell that uses an existing effect, and changing an existing spell. Collect target, cost, range, area, access, states and client behavior.

1. Find the effect by intent or EffectId; for instant kill open only 141. Do not rewrite global damage.
2. Define ID/grade and server rules through SpellLevels; SpellEffects reads and caches normal/critical rows. For melee, configure a point zone, hostile mask, no delay and non-boostable range 1; still test modifiers and portals.
3. Verify the grant, permission and combat bar: FightSpellLayout publishes the bar, LearnedSpells stores learned spells. The client must know the new ID and presentation; SQL alone does not ensure the UI.
4. Choose a local prototype altering an existing test spell or a real new ID with server/client registration. The former is not a new spell.
5. The public contract has no dedicated spell registry or general cast/damage hook. If needed, design an explicit new contract service with validation and cleanup; do not invent an existing API or pretend internal calls are public.
6. Test adjacent allowed, range 2 refused, ally/empty target, AP, special state, death/combat end and authorization. Test mod disabled, cache, client compatibility and regression.

## Evidence / preuves / evidencias
- [Public mod capability matrix](mod-capabilities.md) | [JSON](mod-capabilities.json)
- [Effect 141](effects/141.md) | [SpellLevels](../sql-v217/tables/spelllevels.md) | [Spells](../sql-v217/tables/spells.md) | [CharacterLearnedSpells](../sql-v217/tables/characterlearnedspells.md)
- [Spell casting route](../debug-v216/en/spell-cast.md) | [server mod guide](../topics/en/add-server-mod.md)
- [IServerModHost](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L52) | [ServerModLoader services and hook validation](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L672)
- [SpellEffects.Write / AddSource](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L380) (engine-side API, not public mod contract) | [FightSpellLayout.Current](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FightSpellLayout.cs#L31) | [LearnedSpells.Learn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/LearnedSpells.cs#L144)
- [EffectEngine.MataAlObjetivo](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L2946) | [FightHandler.CastAsync](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817) | [AdminSpellTests](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/AdminSpellTests.cs#L19)

Effect 141 path is statically verified; no mod built or gameplay test run.
