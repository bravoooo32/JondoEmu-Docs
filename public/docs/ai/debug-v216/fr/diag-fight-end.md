# Combat bloqué à la fin, écran de résultat absent

**diag-fight-end · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Le dernier adversaire est mort ou une défaite est déclarée, mais le joueur reste en combat, ne reçoit pas les résultats ou ne revient pas sur la carte.

## À recueillir
- fightId, type et règles de combat, tour, équipes vivantes, vagues, état de combat, résultat attendu, dernier événement et éventuel ACK ; client et commit.
- Distinguer combat réellement non terminé, règlement réclamé, résultat absent, retour carte incomplet et groupe non replacé.

## Diagnostic / chemin d’exécution
1. Vérifier la règle de victoire et les combattants encore vivants ; les combats spéciaux (survie, allié protégé, vagues) ne se terminent pas tous au dernier ennemi visible. Examiner les chemins entrants de EndFightAsync avec impact.py.
2. Si EndFightAsync a été appelé, vérifier TryClaimSettlement ; ne jamais contourner la protection. Suivre PlanRewards puis TerminarParaUnoAsync pour chaque participant et SpectatorsSeeTheEndAsync. Comparer les résultats aux gagnants/perdants.
3. Si résultats présents mais joueur coincé, inspecter BackOnTheMapAsync, FightOffTheMapAsync et FightOverForTheWorldAsync. Pour un abandon, contrôler l’attente de confirmation de la séquence de mort avant les résultats.

## Preuves du code source
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — EndFightAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14762](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14762) — TryClaimSettlement
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14773) — PlanRewards
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14785](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14785) — TerminarParaUnoAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14796](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14796) — BackOnTheMapAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14799](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14799) — FightOffTheMapAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14809](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14809) — FightOverForTheWorldAsync

## Données et stockage
—


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L25) — A_survival_fight
- [Jondo.Unity.Tests/Combat/FightEndTests.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L92) — A_fight_lost
- [Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightAbandonmentTests.cs#L34) — Surrender_results_stay_pending

## Limites / invariants
- Tester victoire, défaite et abandon, avec deux participants, puis règle spéciale si pertinente. Vérifier résultat unique par joueur, récompense unique et audience/retour carte.
- Ne pas forcer une deuxième liquidation pour réparer un écran absent.
FightEndTests couvre le combat de survie et la défaite pendant le tour des bots ; FightAbandonmentTests vérifie que les résultats attendent la confirmation de la séquence de décès.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-fight-end.md) · [JSON](../graph/diag-fight-end.json). 2 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-fight-end.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-fight-end.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
