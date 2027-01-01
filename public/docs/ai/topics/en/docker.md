# Docker deployment

Build, start and operate a headless instance.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Before building
When starting from source, the Docker guide requires building client mod DLLs with Build-ClientMods.ps1 using Dofus 3.6.10.11 with MelonLoader's generated assemblies. The Dockerfile includes these for the relevant packages.

## Start
```bash
cp .env.example .env
docker compose up -d --build
docker compose logs -f
docker compose ps
```
Adjust .env before startup. The readiness message documented upstream is ALL EMULATION SERVICES ONLINE AND READY!.

## Persistence
Compose mounts bases, config and logs volumes. First start initializes the databases; later starts reuse them. Do not run docker compose down -v if you want to keep characters.
```bash
docker compose stop
```

## Remote access
Public ports are configurable separately from internal ports. Change or disable the test account before allowing outside access. Reverse proxy and firewall settings depend on your network.

## Pinned sources
- [docs/docker.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/docker.md#L1)
- [docker-compose.yml:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docker-compose.yml#L1)
- [Dockerfile:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Dockerfile#L1)
- [.env.example:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/.env.example#L1)
- [docs/remote-server.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/remote-server.md#L1)
