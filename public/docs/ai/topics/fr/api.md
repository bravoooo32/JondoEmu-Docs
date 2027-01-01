# API Web et contrôle

Points d’entrée HTTP, authentification et frontières de sécurité.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## API Web
Le composant WebApi définit les routes sous /api/web/ sur le port HAAPI (8888). Les requêtes et réponses sont en JSON. Le guide précise que le backend d’un site doit interroger le serveur ; aucun CORS n’est envoyé. À l’exception de login, les appels requièrent une session.

## Routes principales vérifiées
| Méthode | Route |
| --- | --- |
| POST | /api/web/login |
| POST | /api/web/logout |
| POST | /api/web/logout-all |
| GET | /api/web/me |
| GET | /api/web/account |
| GET | /api/web/ladders/{board} |
| GET | /api/web/characters/{id} |

Les sous-routes account et admin font l’objet de dispatchers distincts. Consultez web-api.md pour les corps, réponses et permissions exactes.

```http
Authorization: Bearer web_…
```

## Sessions et sécurité
Les sessions Web sont distinctes de la session launcher et de celle de jeu. Le token n’est pas un jeton de lancement du client. L’autorisation est contrôlée par le serveur. Ne stockez pas de token dans les fichiers de documentation et n’exposez pas une interface de contrôle directement à Internet sans stratégie d’accès appropriée.

## API de contrôle du launcher
Contract.cs définit le préfixe /api/ ; ControlApi.cs et ses partials contiennent les routes. Ne mélangez pas le contrat Web avec les routes de contrôle ou de test.

## Pinned sources
- [Jondo.Unity.Server/Network/WebApi.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L32)
- [Jondo.Unity.Server/Network/WebApi.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L53)
- [docs/web-api.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L1)
- [docs/web-api.md:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L27)
- [Jondo.Unity.Contract/Contract.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Contract.cs#L24)
- [Jondo.Unity.Server/Network/ControlApi.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/ControlApi.cs#L1)
