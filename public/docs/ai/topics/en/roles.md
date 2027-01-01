# Roles and permissions

Understand access levels and server-side authorization.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Role levels
| Value | Constant | Purpose |
| --- | --- | --- |
| 1 | Jugador | Player |
| 2 | Moderador | Moderator |
| 3 | GameMasterPadawan | Assistance and events |
| 4 | GameMaster | Character operations |
| 5 | Administrador | Server administration |
Roles are persisted in Accounts.Role. Roles.AlMenos checks whether the account's role meets the minimum level. Client visibility is not a security boundary.

## Commands and admin window
The server checks tokens and roles. The README describes the F10 admin window when the client is started via the launcher with an authorized account, plus the staff menu and F11. Verify client compatibility.

## Pinned sources
- [Jondo.Unity.Contract/Roles.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Roles.cs#L17)
- [docs/role.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/role.md#L1)
- [README.md:994](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L994)
- [docs/admin-window.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/admin-window.md#L1)
