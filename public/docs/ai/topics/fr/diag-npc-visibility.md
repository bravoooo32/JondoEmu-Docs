# PNJ absent, invisible ou inaccessible

Un PNJ n’apparaît pas, le dialogue est inaccessible ou sa visibilité diffère entre personnages.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- mapId, npcId et contextualId si connu ; état de quête/étape, événement, client, commit.
- Comparer deux personnages de progression différente et vérifier si le PNJ manque dès le chargement ou après un objectif.
## Arbre de diagnostic — vérifier dans cet ordre
1. Examiner les lignes NpcSpawns et le placement de contenu : lire Npcs.Read puis Npcs.Of(mapId). Si le PNJ manque des placements réellement chargés, vérifier les données et le modèle disponible plutôt que sa visibilité.
2. S’il figure dans Of mais reste invisible, inspecter Npcs.VisibleNow et VisibleAsThingsStand : critère de quête, règles saisonnières, salle vaincue, gardien de donjon et contexte du personnage. Npcs.Find refuse un acteur invisible.
3. Si la visibilité serveur est correcte, inspecter la boucle Npcs.Of → VisibleNow → MapActorMessages.Npc dans MapInformationMessages. Si seul le dialogue manque, vérifier NpcDialogues.For et la progression de quête plutôt que de déplacer le PNJ.
## Validation et invariants
- Vérifier visibilité et interaction pour un personnage éligible et un autre non éligible, avant/après l’objectif et rechargement de carte.
- Ne pas supprimer les critères pour tous les joueurs : corriger seulement la donnée ou règle fautive.
## Précédent documenté
BrotherhoodQuestNpcVisibilityTests vérifie l’apparition et disparition d’un PNJ uniquement pour le propriétaire de la quête ; AbsentNpcPlacementTests couvre un placement vers un NPC ou une carte absents du monde.
## Outils de recherche pour l’IA
```bash
python impact.py VisibleNow --depth 2
python impact.py VisibleAsThingsStand --depth 2
python impact.py NpcDialogues --depth 2
python impact.py MapInformationMessages --depth 2
python impact.py NpcSpawns --kind table
python impact.py NpcTemplates --kind table
```
## Tests candidats, non exécutés ici
- `BrotherhoodQuestNpcVisibilityTests` — `Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19`
- `AbsentNpcPlacementTests` — `Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AbsentNpcPlacementTests|FullyQualifiedName~BrotherhoodQuestNpcVisibilityTests"
```
## Guides associés
- [Modifier ou réparer une quête](change-quest.md)
- [Monde, cartes et interactions](monde.md)
- [Déboguer une fuite de contexte joueur](debug-session.md)

## Pinned sources
- [Jondo.Unity.Server/Managers/Npcs.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71)
- [Jondo.Unity.Server/Managers/Npcs.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L75)
- [Jondo.Unity.Server/Managers/Npcs.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L222)
- [Jondo.Unity.Server/Managers/Npcs.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L620)
- [Jondo.Unity.Server/Managers/Npcs.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L638)
- [Jondo.Unity.Server/Managers/NpcDialogues.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L87)
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L134)
- [Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs#L19)
- [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L20)
