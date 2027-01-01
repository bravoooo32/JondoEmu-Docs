# Mécanismes de bout en bout

Parcours vérifiés statiquement, par système. Les tests sont des références, non des résultats V5.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revue statique du commit épinglé, pas une trace runtime. Les références et alias sont vérifiés dans la source; ne pas mélanger les profils.

- [Génération et repeuplement des monstres](flow-monster-spawn.md) — De la sous-zone aux groupes visibles, puis au remplacement après victoire.
- [Chargement de carte et visibilité](flow-map-information.md) — De la demande réseau à la carte, aux acteurs et aux hooks d’arrivée.
- [Butin et récompenses de combat](flow-fight-rewards.md) — De la victoire et du grade au tirage, à l’attribution et à l’inventaire.
- [Équiper un objet et synchroniser l’inventaire](flow-equipment.md) — Du déplacement d’un UID jusqu’aux statistiques, au look et à la persistance.
- [Progression et validation des quêtes](flow-quest-progress.md) — De la demande ou de l’événement serveur à l’étape persistée et au journal.

- [API documentaire locale](knowledge-api.md)

## Pinned sources
