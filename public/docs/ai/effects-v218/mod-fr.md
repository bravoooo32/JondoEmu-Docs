# Créer un sort spécial ou un mod serveur

Distinguer dès le départ : un nouvel effet, un nouveau sort utilisant un effet existant, ou une modification d’un sort existant. Demander cible, coût, distance, zone, droit d’accès, état et comportement côté client.

1. Chercher l’effet par intention ou EffectId dans l’atlas. Pour un one-shot, lire seulement la fiche 141. Ne pas réécrire la formule globale.
2. Définir l’ID/grade et les paramètres serveur dans SpellLevels ; SpellEffects lit EffectsJson/CriticalEffectsJson et met les lignes en cache. Composer une zone ponctuelle, un masque hostile, un effet sans délai, une portée serveur de 1 et non modifiable, sans prétendre qu’une simple valeur SQL suffit à bloquer les modificateurs/portails.
3. Vérifier la publication du sort et les droits : FightSpellLayout fournit la barre de combat, LearnedSpells stocke les sorts acquis. Le client doit aussi connaître un nouvel ID / sa présentation ; une nouvelle ligne SQL ne suffit pas à garantir l’UI.
4. Choisir entre prototype local sur un sort de test existant et véritable nouveau sort. Le premier modifie un comportement existant et ne crée pas d’ID ; le second exige une méthode d’enregistrement des données serveur/client.
5. Le contrat public actuel ne fournit pas de service de registre de sorts ni de hook général de lancement/dégâts. Si nécessaire, proposer une extension de contrat explicite (pas une API existante inventée), avec validation et nettoyage à la désactivation. Ne pas ajouter de référence dépendant des internals en prétendant utiliser le contrat public.
6. Tester lancement autorisé (distance 1), refus à distance 2, allié/cible vide, PA, état spécial, mort/fin de combat et droits. Vérifier désactivation, cache, version client et absence de régression sur les autres sorts.

## Evidence / preuves / evidencias
- [Public mod capability matrix](mod-capabilities.md) | [JSON](mod-capabilities.json)
- [Effect 141](effects/141.md) | [SpellLevels](../sql-v217/tables/spelllevels.md) | [Spells](../sql-v217/tables/spells.md) | [CharacterLearnedSpells](../sql-v217/tables/characterlearnedspells.md)
- [Spell casting route](../debug-v216/fr/spell-cast.md) | [server mod guide](../topics/fr/add-server-mod.md)
- [IServerModHost](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L52) | [ServerModLoader services and hook validation](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L672)
- [SpellEffects.Write / AddSource](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L380) (engine-side API, not public mod contract) | [FightSpellLayout.Current](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FightSpellLayout.cs#L31) | [LearnedSpells.Learn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/LearnedSpells.cs#L144)
- [EffectEngine.MataAlObjetivo](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L2946) | [FightHandler.CastAsync](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817) | [AdminSpellTests](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/AdminSpellTests.cs#L19)

Le cas 141 est une trace statique vérifiée ; aucun mod compilé ni test en jeu exécuté.
