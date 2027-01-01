# Configuration and ports

Find settings, persistent files and internal listeners.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Directories
Core centralizes emulator path resolution. datos/ contains distributed resources, bases/ the persistent databases, config/ the settings and mods/ the extensions. The .jondo-root marker and JONDO_EMULATOR_ROOT are used in documented source workflows.

## Internal ports
| ServerPorts constant | Port | Purpose |
| --- | --- | --- |
| Game | 5555 | Game and connection |
| GameNode | 5556 | Compatibility / game node |
| Chat | 6337 | Chat |
| Haapi | 8888 | HAAPI, control and Web API |
| Zaap | 15881 | Zaap |
| Wakfu | 5558 | Wakfu |
These are internal ports, not a requirement to expose them online. Docker supports different host port mappings; the launcher must use the reachable public ports.

## Operational settings
config/server_settings.json contains settings including the ServerMods array. Consult ServerSettings and the desktop guide for the settings available at the selected revision. Preserve other values when changing one setting.

## Pinned sources
- [Jondo.Unity.Core/ServerPorts.cs:4](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/ServerPorts.cs#L4)
- [Jondo.Unity.Core/Paths.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L59)
- [Jondo.Unity.Server/ServerSettings.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L1)
- [docker-compose.yml:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docker-compose.yml#L23)
- [docs/server-desktop.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-desktop.md#L1)
