# Arquitectura general

Vista de conjunto de procesos, bibliotecas y datos.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Componentes
El lanzador, el servidor y Studio son ejecutables separados. El servidor referencia proyectos de protocolo, mundo, contrato y otros clientes. Studio es un editor de contenido, no un servidor de juego.

See structured index: architecture.md

## Límites de módulos
| Proyecto | Responsabilidad identificable |
| --- | --- |
| Jondo.Unity.Server | Ejecución, handlers, red y gestores |
| Jondo.Unity.Core | Rutas, puertos y versiones comunes |
| Jondo.Unity.Contract | Contrato compartido, roles e interfaces de mods |
| Jondo.Unity.World | Contenido, mapas, misiones y combate |
| Jondo.Unity.Protocol.* | Mensajes y conversiones de protocolo |
| Jondo.Unity.Launcher | Lanzamiento de clientes y servicios |
| Jondo.Unity.Studio | Edición del contenido del mundo |
| Jondo.Wakfu.Server | Implementación del servidor Wakfu |

## Arranque del servidor
StartServicesAndWaitAsync de Program.cs carga las bases e inicializa gestores de mazmorras, mapas, experiencia, hechizos, efectos, oficios e interactivos. Consulte [sesiones](sessions.md).

## Pinned sources
- [Jondo.Unity.Server/Jondo.Unity.Server.csproj:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Jondo.Unity.Server.csproj#L55)
- [Jondo.Unity.Server/Program.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L125)
- [Jondo.Unity.Contract/Contract.cs:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Contract.cs#L6)
- [docs/decoupling.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/decoupling.md#L1)
- [README.md:1100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1100)
