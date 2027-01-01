# Diagnostic par symptôme

Chercher un bug décrit en langage naturel, puis vérifier les hypothèses dans les sources.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Rechercher une fiche

Décrire le symptôme, exemple : « monstres qui ne sont pas censés être là dans Astrub ». Les résultats sont des fiches de triage, pas un diagnostic automatique.

See structured index: index/diagnostics.json

## Méthode et IA

Les fiches distinguent données, logique serveur, état persistant et protocole. Elles sont rédigées à partir du code épinglé, mais ne prouvent pas la cause du problème local.

Collecter le commit, le profil client, le comportement attendu et observé et des identifiants techniques non sensibles. Reproduire sur copie ou environnement de test. Lire le premier état incorrect avant de modifier. Aucun test serveur n’a été relancé dans cette V4.

```bash
python diagnose.py "Astrub monsters wrong zone" --lang fr --json
```

## Index des fiches

- [Monstres inattendus, absents ou mal placés](diag-monster-spawn.md)
- [PNJ absent, invisible ou inaccessible](diag-npc-visibility.md)
- [Quête bloquée ou objectif non validé](diag-quest-stuck.md)
- [Drop absent, taux inattendu ou mauvais receveur](diag-loot.md)
- [Sort refusé, dégâts ou effet incorrect](diag-spell.md)
- [Personnage invisible ou fantôme après changement de carte](diag-player-presence.md)
- [Combat bloqué à la fin, écran de résultat absent](diag-fight-end.md)
- [Action qui ne répond pas ou fonctionne uniquement sur une version](diag-protocol.md)

## Pinned sources
