# Diagnóstico por síntoma

Buscar un fallo descrito en lenguaje natural y verificar hipótesis en las fuentes.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Buscar una guía

Describir el síntoma, por ejemplo « monstruos en una zona incorrecta de Astrub ». Los resultados son guías de diagnóstico, no diagnósticos automáticos.

See structured index: index/diagnostics.json

## Método e IA

Las guías separan datos, lógica servidor, estado persistente y protocolo. Se basan en código fijado pero no demuestran la causa local.

Recopilar commit, perfil cliente, resultado esperado/observado e identificadores técnicos no sensibles. Reproducir en copia de pruebas. Encontrar el primer estado incorrecto antes de editar. No se repitieron pruebas de servidor en V4.

```bash
python diagnose.py "Astrub monsters wrong zone" --lang es --json
```

## Índice de guías

- [Monstruos inesperados, ausentes o mal ubicados](diag-monster-spawn.md)
- [PNJ ausente, invisible o inaccesible](diag-npc-visibility.md)
- [Misión bloqueada u objetivo no validado](diag-quest-stuck.md)
- [Botín ausente, tasa inesperada o receptor incorrecto](diag-loot.md)
- [Hechizo rechazado, daño o efecto incorrecto](diag-spell.md)
- [Personaje invisible o fantasma tras cambiar de mapa](diag-player-presence.md)
- [Combate bloqueado al final o sin pantalla de resultados](diag-fight-end.md)
- [Acción sin respuesta o funciona solo en una versión](diag-protocol.md)

## Pinned sources
