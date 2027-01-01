# Configuración y puertos

Localizar ajustes, archivos persistentes y puertos internos.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Directorios
Core centraliza la resolución de rutas. datos/ contiene recursos distribuidos, bases/ las bases persistentes, config/ los ajustes y mods/ las extensiones. El marcador .jondo-root y JONDO_EMULATOR_ROOT se utilizan en los flujos de desarrollo documentados.

## Puertos internos
| Constante ServerPorts | Puerto | Uso |
| --- | --- | --- |
| Game | 5555 | Juego y conexión |
| GameNode | 5556 | Compatibilidad / nodo de juego |
| Chat | 6337 | Chat |
| Haapi | 8888 | HAAPI, control y API web |
| Zaap | 15881 | Zaap |
| Wakfu | 5558 | Wakfu |
Son puertos internos, no una obligación de publicarlos en Internet. Docker admite mapeos distintos en el host; el lanzador debe utilizar los puertos públicos accesibles.

## Ajustes de operación
config/server_settings.json contiene ajustes entre ellos ServerMods. Consulte ServerSettings y la guía de escritorio para conocer las opciones de la revisión. Conserve los demás valores al cambiar un ajuste.

## Pinned sources
- [Jondo.Unity.Core/ServerPorts.cs:4](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/ServerPorts.cs#L4)
- [Jondo.Unity.Core/Paths.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L59)
- [Jondo.Unity.Server/ServerSettings.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L1)
- [docker-compose.yml:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docker-compose.yml#L23)
- [docs/server-desktop.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-desktop.md#L1)
