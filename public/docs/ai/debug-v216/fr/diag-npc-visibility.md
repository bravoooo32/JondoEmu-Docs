# PNJ absent, invisible ou inaccessible

**diag-npc-visibility · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Un PNJ n’apparaît pas, le dialogue est inaccessible ou sa visibilité diffère entre personnages.

## À recueillir
- mapId, npcId et contextualId si connu ; état de quête/étape, événement, client, commit.
- Comparer deux personnages de progression différente et vérifier si le PNJ manque dès le chargement ou après un objectif.

## Diagnostic / chemin d’exécution
1. Examiner les lignes NpcSpawns et le placement de contenu : lire Npcs.Read puis Npcs.Of(mapId). Si le PNJ manque des placements réellement chargés, vérifier les données et le modèle disponible plutôt que sa visibilité.
2. S’il figure dans Of mais reste invisible, inspecter Npcs.VisibleNow et VisibleAsThingsStand : critère de quête, règles saisonnières, salle vaincue, gardien de donjon et contexte du personnage. Npcs.Find refuse un acteur invisible.
3. Si la visibilité serveur est correcte, inspecter la boucle Npcs.Of → VisibleNow → MapActorMessages.Npc dans MapInformationMessages. Si seul le dialogue manque, vérifier NpcDialogues.For et la progression de quête plutôt que de déplacer le PNJ.

## Preuves du code source
- [Jondo.Unity.Server/Managers/Npcs.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71) — VisibleNow
- [Jondo.Unity.Server/Managers/Npcs.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L75) — VisibleAsThingsStand
- [Jondo.Unity.Server/Managers/Npcs.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L222) — FROM NpcSpawns
- [Jondo.Unity.Server/Managers/Npcs.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L620) — Of(
- [Jondo.Unity.Server/Managers/Npcs.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L638) — Find(
- [Jondo.Unity.Server/Managers/NpcDialogues.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L87) — For(
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L134) — Npcs.Of

## Données et stockage
`NpcSpawns`, `NpcTemplates`

SQL V217: [NpcSpawns](../../sql-v217/tables/npcspawns.md) · [NpcTemplates](../../sql-v217/tables/npctemplates.md)


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs#L19) — Feca_appears
- [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L20) — A_placement_whose

## Limites / invariants
- Vérifier visibilité et interaction pour un personnage éligible et un autre non éligible, avant/après l’objectif et rechargement de carte.
- Ne pas supprimer les critères pour tous les joueurs : corriger seulement la donnée ou règle fautive.
BrotherhoodQuestNpcVisibilityTests vérifie l’apparition et disparition d’un PNJ uniquement pour le propriétaire de la quête ; AbsentNpcPlacementTests couvre un placement vers un NPC ou une carte absents du monde.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-npc-visibility.md) · [JSON](../graph/diag-npc-visibility.json). 7 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-npc-visibility.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-npc-visibility.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
