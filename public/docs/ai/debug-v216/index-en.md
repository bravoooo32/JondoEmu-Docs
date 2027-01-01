# JondoEmu V216 — EN

[Effects V218](../effects-v218/index-en.md) · [Create a spell / mod](../effects-v218/mod-en.md)

[SQL / SQLite V217](../sql-v217/index-en.md) — open one card when storage is involved.

Start here; select one card matching the symptom. If unclear, ask only for missing evidence.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5 · [upstream](https://github.com/Keka-Bron/JondoEmu/tree/41ae9815d52d44d9ccd346810010acb5da96aea5) · [audit status](status.md)

## diagnostic

- [Unexpected, missing or misplaced monsters](en/diag-monster-spawn.md) — astrub, monster, monsters, mob, mobs, spawn, respawn, wrong area, wrong zone, time elemental, sewers, missing monsters
- [Missing, invisible or inaccessible NPC](en/diag-npc-visibility.md) — npc, missing npc, invisible npc, dialogue, guardian, quest npc
- [Stuck quest or objective not credited](en/diag-quest-stuck.md) — quest, stuck quest, objective, quest objective, journal, step, not credited
- [Missing loot, unexpected rate or wrong recipient](en/diag-loot.md) — loot, drop, drops, prospecting, drop rate, missing loot, reward, bestiary
- [Spell refused, wrong damage or effect](en/diag-spell.md) — spell, cast, damage, effect, ap cost, range, critical, wrong damage
- [Invisible or ghost player after map change](en/diag-player-presence.md) — invisible player, ghost player, map change, teleport, presence, instance, invisible character
- [Fight stuck at the end or missing result screen](en/diag-fight-end.md) — fight stuck, fight end, combat stuck, result screen, defeat, victory, last monster, fight never ends
- [Action unresponsive or works only on one version](en/diag-protocol.md) — protocol, 3.6, 3.8, network message, packet, missing_mapping, missing_handler, unresponsive action, incompatible, version

## mechanism

- [Monster generation and replenishment](en/flow-monster-spawn.md) — monster, spawn, subarea, respawn, group, astrub
- [Map loading and visibility](en/flow-map-information.md) — map, actor, visibility, loading, npc
- [Combat loot and rewards](en/flow-fight-rewards.md) — drop, loot, prospecting, xp, kamas, reward, grade
- [Equipping an item and syncing inventory](en/flow-equipment.md) — inventory, equipment, equip, item, amulet, slot, uid
- [Quest progress and validation](en/flow-quest-progress.md) — quest, objective, journal, step, validation, npc

## fast

- [Floor passage / grate](en/floor-passage.md) — grate, trapdoor, fall, floor passage, 104599041
- [Missing dungeon exit NPC](en/dungeon-exit-npc.md) — exit npc, bworkie, dungeon exit, after the boss, 104334851
- [Bin / unclickable object](en/interactive-bin.md) — trash bin, trashbin, garbage bin, unclickable object, interactive object
- [Archmonster in dungeon](en/dungeon-archmonster.md) — archmonster, archimonster, koolich, rare monster, unexpected monsters
- [Missing loot / drop chance](en/loot.md) — loot, drop chance, prospecting, missing drop
- [Equipment rejected / inventory](en/equipment.md) — equip, equipment, item slot, inventory
- [Quest objective stuck](en/quest-progress.md) — quest, quest objective, quest progress
- [Ghost / invisible player](en/player-presence.md) — ghost player, invisible player, map change
- [Spell rejected / wrong damage](en/spell-cast.md) — spell cast, spell, damage, cast rejected
- [Fight stuck at end](en/fight-end.md) — fight stuck, fight end, result screen, victory without results

## If no card matches
- [Projects / directories](projects.md)
- [Exact method name](symbols.md)
- [V214 impact fallback](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/README.md)
- [Machine-readable route index](routes.json)

Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
