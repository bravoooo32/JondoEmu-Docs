# Despliegue Docker

Compilar, iniciar y operar una instancia sin interfaz.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Antes de compilar
La guía Docker requiere construir las DLL de los mods de cliente con Build-ClientMods.ps1 desde Dofus 3.6.10.11 con los ensamblados de MelonLoader si parte del código. El Dockerfile las incluye para los paquetes correspondientes.

## Iniciar
```bash
cp .env.example .env
docker compose up -d --build
docker compose logs -f
docker compose ps
```
Adapte .env antes de iniciar. El mensaje de disponibilidad documentado es ALL EMULATION SERVICES ONLINE AND READY!.

## Persistencia
Compose monta los volúmenes bases, config y logs. El primer arranque inicializa las bases y los siguientes las reutilizan. No ejecute docker compose down -v si desea conservar los personajes.
```bash
docker compose stop
```

## Acceso remoto
Los puertos públicos se configuran independientemente de los internos. Cambie o desactive la cuenta de prueba antes de permitir accesos externos. El proxy inverso y el cortafuegos dependen de su red.

## Pinned sources
- [docs/docker.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/docker.md#L1)
- [docker-compose.yml:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docker-compose.yml#L1)
- [Dockerfile:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Dockerfile#L1)
- [.env.example:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/.env.example#L1)
- [docs/remote-server.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/remote-server.md#L1)
