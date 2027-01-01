# API documental local

Recuperación compacta a demanda desde mecanismos y SQLite.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Extraer pack IA V5 e iniciar servidor local. Solo lee índices documentales, nunca bases del juego. Sin dependencias Python externas.

```bash
python knowledge.py search "spawn" --lang es
python knowledge.py mechanism flow-monster-spawn --lang es --detail summary
python api.py --port 8765
```

Usar summary para diagnóstico, steps o un paso, full solo si necesario. Otras rutas leen SQLite en solo lectura. Búsqueda léxica, relaciones estáticas y limitadas. Sin resultados runtime, autenticación pública ni MCP entregado.

```text
GET /v1/meta
GET /v1/search?q=spawn&lang=es
GET /v1/mechanisms/flow-monster-spawn?detail=steps&lang=es
GET /v1/mechanisms/flow-monster-spawn/steps/lazy?lang=es
GET /v1/symbols?q=GetSpawnableMonsterIds
GET /v1/relations?symbol_id=ID
GET /v1/sql?q=MapMobs
GET /v1/messages?q=MapInformationRequest
GET /v1/tests?q=MonsterVetoTests
GET /v1/data?q=groups.json
GET /v1/diagnose?q=Astrub&lang=es
```

Rutas y aliases fijados al commit; comprobar checkout antes de modificar.

## Pinned sources
