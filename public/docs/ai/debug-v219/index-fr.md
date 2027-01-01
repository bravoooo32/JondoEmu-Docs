# JondoEmu V216 — FR

[Effects V218](../effects-v218/index-fr.md) · [Créer un sort / mod](../effects-v218/mod-fr.md)

[SQL / SQLite V217](../sql-v217/index-fr.md) — ouvre une seule fiche si les données sont concernées.

Commence ici; choisis une seule fiche proche du symptôme. Si le besoin est ambigu, demande uniquement les informations manquantes.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5 · [upstream](https://github.com/Keka-Bron/JondoEmu/tree/41ae9815d52d44d9ccd346810010acb5da96aea5) · [audit status](../debug-v216/status.md)

## diagnostic

Priorité : une demande de don/contribution de guilde (même « MAX ne fait rien ») prime sur le diagnostic générique protocole ou butin.

- [Contribution de kamas de guilde : MAX / validation sans effet](fr/diag-guild-contribution.md) - contribution de guilde, contribution de kamas, kamas guilde, kamas de guilde, don de guilde, don multiple, contribution max, max guilde, max ne fonctionne pas, valider sans effet, contributions restantes, GuildContributionRequest, ContributionCount, ContributeAsync

- [Monstres inattendus, absents ou mal placés](../debug-v216/fr/diag-monster-spawn.md) — astrub, monstre, monstres, mob, mobs, spawn, respawn, mauvaise zone, apparition, élémentaire du temps, égouts, monstre absent, monstres qui ne sont pas censés être là
- [PNJ absent, invisible ou inaccessible](../debug-v216/fr/diag-npc-visibility.md) — pnj, npc, pnj absent, pnj invisible, dialogue, gardien, quête invisible
- [Quête bloquée ou objectif non validé](../debug-v216/fr/diag-quest-stuck.md) — quête, quetes, quête bloquée, objectif, validation, journal, étape, quest objective
- [Drop absent, taux inattendu ou mauvais receveur](../debug-v216/fr/diag-loot.md) — drop, drops, butin, loot, prospection, taux de drop, objet ne tombe pas, récompense, bestiaire
- [Sort refusé, dégâts ou effet incorrect](../debug-v216/fr/diag-spell.md) — sort, sorts, effet, dégâts, pa, portée, sort refusé, sort bug, spell, critique
- [Personnage invisible ou fantôme après changement de carte](../debug-v216/fr/diag-player-presence.md) — personnage invisible, joueur invisible, joueur fantôme, changement de carte, téléportation, présence, instance, invisible, map change
- [Combat bloqué à la fin, écran de résultat absent](../debug-v216/fr/diag-fight-end.md) — combat bloqué, combat ne se termine pas, fin combat, écran de résultat, défaite, victoire, combat infinie, dernier monstre, fin du combat
- [Action qui ne répond pas ou fonctionne uniquement sur une version](../debug-v216/fr/diag-protocol.md) — protocole, protocol, 3.6, 3.8, message réseau, paquet, packet, missing_mapping, missing_handler, action ne répond pas, incompatibilité, version

## mechanism

- [Génération et repeuplement des monstres](../debug-v216/fr/flow-monster-spawn.md) — monstre, astrub, spawn, groupe, sous-zone, respawn, apparition, mapmob, monstres, groupes
- [Chargement de carte et visibilité](../debug-v216/fr/flow-map-information.md) — carte, map, acteur, visibilité, chargement, pnj, map information, cartes, acteurs
- [Butin et récompenses de combat](../debug-v216/fr/flow-fight-rewards.md) — drop, butin, prospection, xp, kamas, récompense, grade, loot, drops, récompenses
- [Équiper un objet et synchroniser l’inventaire](../debug-v216/fr/flow-equipment.md) — inventaire, équipement, stuff, objet, amulette, position, uid, objets, équipements
- [Progression et validation des quêtes](../debug-v216/fr/flow-quest-progress.md) — quête, objectif, journal, étape, validation, pnj, quêtes, objectifs

## fast

- [Passage au sol / grille](../debug-v216/fr/floor-passage.md) — grille, trappe, chute, passage au sol, cachot, 104599041
- [PNJ de sortie absent](../debug-v216/fr/dungeon-exit-npc.md) — pnj de sortie, bworkie, sortie de donjon, apres le boss, 104334851
- [Poubelle / objet non cliquable](../debug-v216/fr/interactive-bin.md) — poubelle, frigost, objet non cliquable, interactif inactif, interactif non interactif
- [Archimonstre en donjon](../debug-v216/fr/dungeon-archmonster.md) — archimonstre, archmonstre, koulosse, monstre rare, monstres inattendus
- [Butin / drop absent](../debug-v216/fr/loot.md) — drop, butin, prospection, taux de drop
- [Équipement refusé / inventaire](../debug-v216/fr/equipment.md) — equiper, equipement, emplacement, objet equipe, inventaire
- [Objectif de quête bloqué](../debug-v216/fr/quest-progress.md) — quete, objectif de quete, validation objectif
- [Personnage fantôme / invisible](../debug-v216/fr/player-presence.md) — personnage fantome, joueur invisible, personnage invisible, changement de carte
- [Sort refusé / dégâts incorrects](../debug-v216/fr/spell-cast.md) — sort refuse, sort, degats, lancer un sort
- [Combat bloqué à la fin](../debug-v216/fr/fight-end.md) — fin de combat, combat bloque, ecran de resultat, victoire sans resultat

## Si aucune fiche ne correspond
- [Projects / directories](../debug-v216/projects.md)
- [Exact method name](../debug-v216/symbols.md)
- [V214 impact fallback](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/README.md)
- [Machine-readable route index](routes.json)

Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.

[V219 scope](status.md) · [silent-return catalogue (JSON)](silent-rejects.json).
