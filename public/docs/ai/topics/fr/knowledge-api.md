# API documentaire locale

Recherche compacte à la demande dans les mécanismes et SQLite.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Extraire le pack IA V5 et lancer le serveur en local. Il ne consulte que les index documentaires, jamais les bases du jeu. Sans dépendance Python externe.

```bash
python knowledge.py search "spawn" --lang fr
python knowledge.py mechanism flow-monster-spawn --lang fr --detail summary
python api.py --port 8765
```

La réponse summary suffit au triage. Demander steps ou un seul step, puis full seulement si nécessaire. Les autres routes interrogent SQLite en lecture seule. La recherche est lexicale; les relations sont statiques et bornées. Pas de résultats dynamiques, d’authentification publique ni de MCP livré.

```text
GET /v1/meta
GET /v1/search?q=spawn&lang=fr
GET /v1/mechanisms/flow-monster-spawn?detail=steps&lang=fr
GET /v1/mechanisms/flow-monster-spawn/steps/lazy?lang=fr
GET /v1/symbols?q=GetSpawnableMonsterIds
GET /v1/relations?symbol_id=ID
GET /v1/sql?q=MapMobs
GET /v1/messages?q=MapInformationRequest
GET /v1/tests?q=MonsterVetoTests
GET /v1/data?q=groups.json
GET /v1/diagnose?q=Astrub&lang=fr
```

Les chemins et alias sont épinglés au commit; vérifier le checkout réel avant toute modification.

## Pinned sources
