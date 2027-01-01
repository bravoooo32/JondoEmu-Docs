# Ajouter une route HTTP

Séparer Web API, contrôle, authentification et contrat JSON.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
HaapiServer distribue vers WebApi.Handles/RespondAsync ou ControlApi. WebApi.Read extrait la méthode, les segments et le jeton Bearer ; RespondAsync sélectionne les routes. Only vérifie la méthode, Account et Administrator les niveaux d’accès.

## Où modifier
Ajouter la route au dispatcher approprié ; pour administration utiliser la branche admin, vérifier le rôle, valider le JSON et réutiliser les services métier. Mettre à jour docs/web-api.md. Pour une route de mod, utiliser le contrat RegisterAuthenticatedControlRoute.

## Diagnostic et invariants
Tester méthode incorrecte, jeton absent/expiré, rôle insuffisant, corps invalide, ressource manquante et succès. Ne pas exposer de secrets ni ajouter un contournement dans le contrôle de test. La Web API est conçue pour un backend, sans en-tête CORS.

## Tests à exécuter
WebApiTests : inspecter les fixtures et adapter la couverture de contrat avant reproduction HTTP.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~WebApiTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/HaapiServer.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/HaapiServer.cs#L226)
- [Jondo.Unity.Server/Network/WebApi.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L42)
- [Jondo.Unity.Server/Network/WebApi.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L51)
- [Jondo.Unity.Server/Network/WebApi.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L78)
- [Jondo.Unity.Server/Network/ControlApi.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/ControlApi.cs#L69)
- [Jondo.Unity.Contract/IServerMod.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L82)
- [docs/web-api.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L1)
- [Jondo.Unity.Server.Tests/WebApiTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WebApiTests.cs#L1)
