# Atlas SQL — V217

Si le nom de la table est connu, ouvre directement une seule fiche : `tables/<nom en minuscules>.md` (ou `.json`). Sinon choisis une lettre. Ne charge pas tout le catalogue.

Schéma livré = métadonnées SQLite vérifiées dans world.db du commit, pas la base migrée en production. Code DDL = déclaration statique analysée isolément; les variantes de test ne prouvent pas le schéma serveur. Les références sont des candidats statiques issus de chaînes SQL, et les méthodes sont jointes par position source. Aucune exécution du serveur.

Commit 41ae9815d52d44d9ccd346810010acb5da96aea5. [Status](status.json) | [Machine catalog](catalog.json).

## Noms de tables
[A (32)](names/a.md) · [B (10)](names/b.md) · [C (52)](names/c.md) · [D (47)](names/d.md) · [E (2)](names/e.md) · [G (26)](names/g.md) · [H (10)](names/h.md) · [I (3)](names/i.md) · [J (3)](names/j.md) · [K (4)](names/k.md) · [M (12)](names/m.md) · [N (2)](names/n.md) · [P (7)](names/p.md) · [R (7)](names/r.md) · [S (25)](names/s.md) · [T (8)](names/t.md) · [W (55)](names/w.md)

Example: [NpcSpawns](tables/npcspawns.md) | [NpcTemplates](tables/npctemplates.md).
