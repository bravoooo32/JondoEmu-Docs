# Web and control API

HTTP entry points, authentication and security boundaries.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Web API
WebApi defines /api/web/ routes on HAAPI port 8888. Requests and responses use JSON. The guide specifies backend-to-server requests, without CORS. All routes except login require a session.

## Verified main routes
| Method | Route |
| --- | --- |
| POST | /api/web/login |
| POST | /api/web/logout |
| POST | /api/web/logout-all |
| GET | /api/web/me |
| GET | /api/web/account |
| GET | /api/web/ladders/{board} |
| GET | /api/web/characters/{id} |
Account and admin subroutes have distinct dispatchers. See web-api.md for exact request bodies, responses and permissions.
```http
Authorization: Bearer web_…
```

## Sessions and security
Web sessions are separate from launcher/game sessions; Web tokens cannot launch clients. Authorization is enforced on the server. Do not put tokens into documentation or expose control interfaces without appropriate access controls.

## Launcher control API
Contract.cs defines the /api/ prefix; ControlApi.cs and its partials contain routes. Do not confuse Web, control and test contracts.

## Pinned sources
- [Jondo.Unity.Server/Network/WebApi.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L32)
- [Jondo.Unity.Server/Network/WebApi.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L53)
- [docs/web-api.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L1)
- [docs/web-api.md:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L27)
- [Jondo.Unity.Contract/Contract.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Contract.cs#L24)
- [Jondo.Unity.Server/Network/ControlApi.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/ControlApi.cs#L1)
