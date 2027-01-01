# JondoEmu V216 — ES

[Effects V218](../effects-v218/index-es.md) · [Crear un hechizo / mod](../effects-v218/mod-es.md)

[SQL / SQLite V217](../sql-v217/index-es.md) — abre una sola ficha si intervienen datos.

Empieza aquí; selecciona una ficha que coincida con el síntoma. Si es ambiguo, pide solo evidencia que falte.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5 · [upstream](https://github.com/Keka-Bron/JondoEmu/tree/41ae9815d52d44d9ccd346810010acb5da96aea5) · [audit status](status.md)

## diagnostic

- [Monstruos inesperados, ausentes o mal ubicados](es/diag-monster-spawn.md) — astrub, monstruo, monstruos, mob, mobs, spawn, respawn, zona incorrecta, zona equivocada, elementales del tiempo, alcantarillas, monstruo ausente
- [PNJ ausente, invisible o inaccesible](es/diag-npc-visibility.md) — pnj, npc, pnj ausente, pnj invisible, diálogo, guardián
- [Misión bloqueada u objetivo no validado](es/diag-quest-stuck.md) — misión, misiones, misión bloqueada, objetivo, validación, diario, etapa
- [Botín ausente, tasa inesperada o receptor incorrecto](es/diag-loot.md) — botín, drop, drops, prospección, tasa de drop, recompensa, bestiario
- [Hechizo rechazado, daño o efecto incorrecto](es/diag-spell.md) — hechizo, hechizos, efecto, daño, pa, alcance, crítico, lanzamiento
- [Personaje invisible o fantasma tras cambiar de mapa](es/diag-player-presence.md) — personaje invisible, jugador invisible, jugador fantasma, cambio de mapa, teletransporte, presencia, instancia
- [Combate bloqueado al final o sin pantalla de resultados](es/diag-fight-end.md) — combate bloqueado, fin combate, pantalla de resultados, derrota, victoria, último monstruo, combate no termina
- [Acción sin respuesta o funciona solo en una versión](es/diag-protocol.md) — protocolo, 3.6, 3.8, mensaje de red, paquete, missing_mapping, missing_handler, acción no responde, incompatibilidad, versión

## mechanism

- [Generación y reposición de monstruos](es/flow-monster-spawn.md) — monstruo, subzona, grupo, aparición, reaparición, astrub
- [Carga y visibilidad del mapa](es/flow-map-information.md) — mapa, actor, visibilidad, carga, pnj
- [Botín y recompensas de combate](es/flow-fight-rewards.md) — botín, drop, prospección, xp, kamas, recompensa, grado
- [Equipar un objeto y sincronizar inventario](es/flow-equipment.md) — inventario, equipo, equipar, objeto, amuleto, uid
- [Progreso y validación de misiones](es/flow-quest-progress.md) — misión, objetivo, diario, etapa, validación, pnj

## fast

- [Paso de suelo / rejilla](es/floor-passage.md) — rejilla, trampilla, caida, paso de suelo, 104599041
- [PNJ de salida ausente](es/dungeon-exit-npc.md) — pnj de salida, bworky, salida de mazmorra, despues del jefe, 104334851
- [Papelera / objeto no interactivo](es/interactive-bin.md) — papelera, contenedor de basura, objeto no interactivo, interactivo inactivo
- [Archimonstruo en mazmorra](es/dungeon-archmonster.md) — archimonstruo, trankitronko, monstruo raro, monstruos inesperados
- [Botín / drop ausente](es/loot.md) — botin, drop, prospeccion, tasa de caida
- [Equipo rechazado / inventario](es/equipment.md) — equipar, equipo, ranura, inventario
- [Objetivo de misión bloqueado](es/quest-progress.md) — mision, objetivo de mision, progreso de mision
- [Personaje fantasma / invisible](es/player-presence.md) — personaje fantasma, jugador invisible, cambio de mapa
- [Hechizo rechazado / daño erróneo](es/spell-cast.md) — hechizo, dano, lanzar hechizo
- [Combate bloqueado al final](es/fight-end.md) — fin de combate, combate bloqueado, pantalla de resultados

## Si ninguna ficha coincide
- [Projects / directories](projects.md)
- [Exact method name](symbols.md)
- [V214 impact fallback](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/README.md)
- [Machine-readable route index](routes.json)

No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
