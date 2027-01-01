# Travailler avec une IA

Du besoin utilisateur au correctif testé : recherche, preuve, impact et validation.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Contrat de travail
Le code à la révision analysée est la source de vérité. Les documents officiels et AGENTS.md font autorité sur les conventions. L'index AST localise des déclarations et des appels syntaxiques ; il ne résout pas les surcharges, la réflexion ou les appels dynamiques. Un test indexé n'est pas un test exécuté.

## Procédure pour une modification
1. Identifier précisément le client cible, le profil protocolaire, le symptôme, le comportement attendu et le commit local.
2. Chercher le nom du message, du handler, du paramètre ou de la méthode. Inspecter le symbole, ses déclarations, les appels entrants candidats et les tests.
3. Lire le corps réel et les règles AGENTS.md applicables. Suivre l'entrée réseau ou commande, la validation, la mutation d'état, la sauvegarde et la réponse ou diffusion.
4. Déterminer le plus petit correctif et les invariants (autorisation, acteur courant, compatibilité protocolaire, persistance). Préférer un hook public s'il convient.
5. Écrire un test de régression qui échoue avant le correctif. Exécuter un filtre de tests ciblé, puis la suite concernée et une reproduction client si nécessaire.
6. Rendre compte avec chemins/lignes, diff, tests effectivement exécutés et risques non vérifiés.

## Contexte portable
Le pack JondoEmu-AI-Knowledge-v5.zip est conçu pour la recherche dans un clone local. Extraire le pack à côté du dépôt, sans écraser ses propres AGENTS.md.
```bash
python locate.py RollLoot --repo /chemin/JondoEmu
python locate.py QuestObjectiveValidationRequest --repo /chemin/JondoEmu
python locate.py ExperienceBonusPercent --repo /chemin/JondoEmu
```
Le résultat contient les candidats, extraits de source, tests et appels à examiner. La commande refuse de présenter des lignes locales comme épinglées si le commit ne correspond pas. Les guides suivants sont des points de départ, pas une preuve de couverture exhaustive.

## Index interactifs
- [Déclarations et inspection](references.md)
- [Fichiers et dépendances](fichiers.md)
- [Tests de régression](test-index.md)
- [Appels syntaxiques](call-index.md)

V5: [Mechanisms](mechanism-index.md) · [Local documentation API](knowledge-api.md).


## Pinned sources
- [AGENTS.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L1)
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
