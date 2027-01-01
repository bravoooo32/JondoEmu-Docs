# Déboguer une fuite de contexte joueur

Session explicite, façade ambiante et isolation entre personnages.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
GameNodeProxy enveloppe le traitement d’un paquet avec SessionContext.Push ; GameSession.cs définit SessionContext. Certains services historiques lisent la façade ambiante (le commentaire du proxy le précise), tandis que FightRewards pousse le contexte du receveur pour RollLoot.

## Où modifier
Identifier chaque lecture de SessionContext.State et les méthodes prenant GameSession/SessionState. Préférer passer explicitement l’acteur quand le code le permet ; si un service historique l’exige, utiliser un scope Push correctement borné.

## Diagnostic et invariants
Reproduire avec deux comptes/personnages, actions intercalées ou récompenses multiples. Vérifier avant/après await, retour du scope, fermeture et mise à jour des autres joueurs. Ne jamais corriger en mettant un acteur global statique.

## Tests à exécuter
TrafficSessionIdentityTests et les tests multi-personnages de la fonctionnalité concernée. Ajouter une assertion sur les deux acteurs, pas seulement le résultat du premier.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TrafficSessionIdentityTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:153](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L153)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:492](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L492)
- [Jondo.Unity.Server/Network/GameSession.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L222)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Tests/Diagnostics/TrafficSessionIdentityTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Diagnostics/TrafficSessionIdentityTests.cs#L1)
