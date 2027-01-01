# Déploiement Docker

Construire, démarrer et administrer une instance headless.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Avant de construire
Le guide Docker demande de construire les DLL des mods client avec Build-ClientMods.ps1 dans un client Dofus 3.6.10.11 doté des assemblages MelonLoader, si vous partez des sources. Le Dockerfile les intègre pour les packages concernés.

## Démarrer
```bash
cp .env.example .env
docker compose up -d --build
docker compose logs -f
docker compose ps
```
Adaptez .env avant le lancement. Le message de readiness du guide est ALL EMULATION SERVICES ONLINE AND READY!.

## Persistance
Le compose officiel monte trois volumes : bases, config et logs. Le premier démarrage initialise les bases et les suivants réutilisent les données. Ne lancez pas docker compose down -v si vous souhaitez conserver les personnages.

```bash
docker compose stop
```

## Accès distant
Le compose configure les ports publics indépendamment des ports internes. Changez ou désactivez le compte de test avant d’autoriser l’accès externe. La configuration d’un reverse proxy et du pare-feu dépend de votre réseau.

## Pinned sources
- [docs/docker.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/docker.md#L1)
- [docker-compose.yml:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docker-compose.yml#L1)
- [Dockerfile:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Dockerfile#L1)
- [.env.example:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/.env.example#L1)
- [docs/remote-server.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/remote-server.md#L1)
