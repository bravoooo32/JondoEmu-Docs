# Trabajar con una IA

De la intención a un parche probado: búsqueda, evidencia, impacto y validación.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Contrato de trabajo
El código de la revisión analizada es la fuente de verdad. Los documentos oficiales y AGENTS.md rigen las convenciones. El AST localiza declaraciones y llamadas sintácticas; no resuelve sobrecargas, reflexión ni despacho dinámico. Una prueba indexada no es una prueba ejecutada.

## Procedimiento de cambio
1. Identificar cliente, perfil de protocolo, síntoma, comportamiento esperado y commit local.
2. Buscar mensaje, manejador, ajuste o método. Inspeccionar declaración, posibles llamadores y pruebas.
3. Leer los cuerpos reales y AGENTS.md aplicables. Seguir entrada, validación, mutación, persistencia y respuesta o difusión.
4. Determinar el parche mínimo y las invariantes (autorización, actor, protocolo, persistencia). Preferir un hook público si procede.
5. Escribir una prueba que falle antes del arreglo; ejecutar filtro, suite pertinente y reproducción del cliente si es necesario.
6. Informar rutas/líneas, diff, pruebas ejecutadas y riesgos pendientes.

## Contexto portátil
Extraer JondoEmu-AI-Knowledge-v5.zip junto al clon sin reemplazar AGENTS.md del proyecto.
```bash
python locate.py RollLoot --repo /ruta/JondoEmu
python locate.py QuestObjectiveValidationRequest --repo /ruta/JondoEmu
python locate.py ExperienceBonusPercent --repo /ruta/JondoEmu
```
El resultado incluye candidatos, fragmentos, pruebas y llamadas que inspeccionar. Las líneas de otro commit no se presentan como fuentes fijadas. Estas guías son puntos de partida, no pruebas de cobertura total.

## Índices interactivos
- [Declaraciones e inspección](references.md)
- [Archivos y dependencias](fichiers.md)
- [Pruebas de regresión](test-index.md)
- [Llamadas sintácticas](call-index.md)

V5: [Mechanisms](mechanism-index.md) · [Local documentation API](knowledge-api.md).


## Pinned sources
- [AGENTS.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L1)
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
