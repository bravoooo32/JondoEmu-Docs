# Presentación del proyecto

Objetivos, alcance y versiones de clientes compatibles.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## ¿Qué es JondoEmu?
JondoEmu es un emulador de servidor de código abierto escrito en C# sobre .NET 10. Sus componentes independientes —servidor, lanzador y editor del mundo— permiten utilizar varios clientes de juego. El repositorio utiliza la licencia MIT.

## Versiones de juego
| Cliente | Estado indicado por el proyecto | Particularidad |
| --- | --- | --- |
| Dofus 3.6.10.11 / 3.6.10.10 | Principal | Perfil estable; contempla mods de cliente |
| Dofus 3.8.2.5 | Experimental | Perfil de protocolo distinto |
| Dofus 2.07 (2.7.6) | Experimental | Frontend Flash independiente |
| Wakfu 1.94.3 | Experimental | Servidor y protocolo Wakfu |
GameVersion.cs define las versiones ofrecidas por el lanzador. Las cuentas pueden compartirse según la configuración, pero los personajes de clientes incompatibles se mantienen separados. No confunda la versión del cliente con la etiqueta de publicación ni con la revisión de código.

## Cómo leer la documentación
Empiece por la [instalación](installation.md) y la [arquitectura](architecture.md). Para encontrar declaraciones y archivos, utilice el [índice de referencias](references.md).

## Pinned sources
- [README.md:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L9)
- [Jondo.Unity.Core/GameVersion.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/GameVersion.cs#L12)
- [LICENSE:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/LICENSE#L1)
