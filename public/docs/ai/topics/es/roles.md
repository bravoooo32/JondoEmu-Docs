# Roles y permisos

Comprender los niveles de acceso y la autorización del servidor.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Niveles
| Valor | Constante | Función |
| --- | --- | --- |
| 1 | Jugador | Jugador |
| 2 | Moderador | Moderador |
| 3 | GameMasterPadawan | Asistencia y eventos |
| 4 | GameMaster | Acciones sobre personajes |
| 5 | Administrador | Administración del servidor |
El rol se guarda en Accounts.Role. Roles.AlMenos comprueba que el rol alcance el mínimo requerido. La visibilidad de elementos del cliente no es una frontera de seguridad.

## Comandos y ventana de administración
El servidor verifica tokens y roles. El README describe la ventana F10 cuando el cliente se inicia desde el lanzador con una cuenta autorizada, además del menú de personal y F11. Compruebe compatibilidad con el cliente.

## Pinned sources
- [Jondo.Unity.Contract/Roles.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Roles.cs#L17)
- [docs/role.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/role.md#L1)
- [README.md:994](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L994)
- [docs/admin-window.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/admin-window.md#L1)
