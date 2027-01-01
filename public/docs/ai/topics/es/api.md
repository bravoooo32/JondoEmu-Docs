# API web y de control

Puntos de entrada HTTP, autenticación y límites de seguridad.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## API web
WebApi define rutas bajo /api/web/ en el puerto HAAPI 8888. Las solicitudes y respuestas son JSON. La guía especifica llamadas del backend al servidor sin CORS. Todas excepto login requieren una sesión.

## Rutas principales verificadas
| Método | Ruta |
| --- | --- |
| POST | /api/web/login |
| POST | /api/web/logout |
| POST | /api/web/logout-all |
| GET | /api/web/me |
| GET | /api/web/account |
| GET | /api/web/ladders/{board} |
| GET | /api/web/characters/{id} |
Las subrutas account y admin tienen dispatchers distintos. Consulte web-api.md para cuerpos, respuestas y permisos exactos.
```http
Authorization: Bearer web_…
```

## Sesiones y seguridad
Las sesiones web son distintas de las del lanzador y el juego; un token web no puede iniciar el cliente. El servidor aplica las autorizaciones. No incluya tokens en la documentación ni exponga interfaces de control sin controles de acceso adecuados.

## API de control del lanzador
Contract.cs define el prefijo /api/; ControlApi.cs y sus parciales contienen las rutas. No confunda los contratos web, de control y de pruebas.

## Pinned sources
- [Jondo.Unity.Server/Network/WebApi.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L32)
- [Jondo.Unity.Server/Network/WebApi.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L53)
- [docs/web-api.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L1)
- [docs/web-api.md:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L27)
- [Jondo.Unity.Contract/Contract.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Contract.cs#L24)
- [Jondo.Unity.Server/Network/ControlApi.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/ControlApi.cs#L1)
