# Combat bloqué à la fin, écran de résultat absent

Le dernier adversaire est mort ou une défaite est déclarée, mais le joueur reste en combat, ne reçoit pas les résultats ou ne revient pas sur la carte.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- fightId, type et règles de combat, tour, équipes vivantes, vagues, état de combat, résultat attendu, dernier événement et éventuel ACK ; client et commit.
- Distinguer combat réellement non terminé, règlement réclamé, résultat absent, retour carte incomplet et groupe non replacé.
## Arbre de diagnostic — vérifier dans cet ordre
1. Vérifier la règle de victoire et les combattants encore vivants ; les combats spéciaux (survie, allié protégé, vagues) ne se terminent pas tous au dernier ennemi visible. Examiner les chemins entrants de EndFightAsync avec impact.py.
2. Si EndFightAsync a été appelé, vérifier TryClaimSettlement ; ne jamais contourner la protection. Suivre PlanRewards puis TerminarParaUnoAsync pour chaque participant et SpectatorsSeeTheEndAsync. Comparer les résultats aux gagnants/perdants.
3. Si résultats présents mais joueur coincé, inspecter BackOnTheMapAsync, FightOffTheMapAsync et FightOverForTheWorldAsync. Pour un abandon, contrôler l’attente de confirmation de la séquence de mort avant les résultats.
## Validation et invariants
- Tester victoire, défaite et abandon, avec deux participants, puis règle spéciale si pertinente. Vérifier résultat unique par joueur, récompense unique et audience/retour carte.
- Ne pas forcer une deuxième liquidation pour réparer un écran absent.
## Précédent documenté
FightEndTests couvre le combat de survie et la défaite pendant le tour des bots ; FightAbandonmentTests vérifie que les résultats attendent la confirmation de la séquence de décès.
## Outils de recherche pour l’IA
```bash
python impact.py EndFightAsync --depth 2
python impact.py TryClaimSettlement --depth 2
python impact.py TerminarParaUnoAsync --depth 2
python impact.py BackOnTheMapAsync --depth 2
python impact.py FightOverForTheWorldAsync --depth 2
```
## Tests candidats, non exécutés ici
- `FightEndTests` — `Jondo.Unity.Tests/Combat/FightEndTests.cs:25`
- `FightEndTests` — `Jondo.Unity.Tests/Combat/FightEndTests.cs:92`
- `FightAbandonmentTests` — `Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~FightAbandonmentTests|FullyQualifiedName~FightEndTests"
```
## Guides associés
- [Combats, sorts et effets](combat.md)
- [Drop absent, taux inattendu ou mauvais receveur](diag-loot.md)
- [Personnage invisible ou fantôme après changement de carte](diag-player-presence.md)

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
