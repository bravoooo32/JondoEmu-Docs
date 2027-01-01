# JondoEmu V216 — EN

[Effects V218](../effects-v218/index-en.md) · [Create a spell / mod](../effects-v218/mod-en.md)

[SQL / SQLite V217](../sql-v217/index-en.md) — open one card when storage is involved.

Start here; select one card matching the symptom. If unclear, ask only for missing evidence.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5 · [upstream](https://github.com/Keka-Bron/JondoEmu/tree/41ae9815d52d44d9ccd346810010acb5da96aea5) · [audit status](../debug-v216/status.md)

## diagnostic

Priority: guild contribution/donation intent (even “MAX does nothing”) wins over generic protocol or loot troubleshooting.

- [Guild kamas contribution: MAX / confirmation does nothing](en/diag-guild-contribution.md) - guild contribution, guild kamas, kamas guild, guild donation, max contribution, maximum contribution, batch donation, confirm does nothing, participate with the max, GuildContributionRequest, ContributionCount, ContributeAsync

- [Unexpected, missing or misplaced monsters](../debug-v216/en/diag-monster-spawn.md) — astrub, monster, monsters, mob, mobs, spawn, respawn, wrong area, wrong zone, time elemental, sewers, missing monsters
- [Missing, invisible or inaccessible NPC](../debug-v216/en/diag-npc-visibility.md) — npc, missing npc, invisible npc, dialogue, guardian, quest npc
- [Stuck quest or objective not credited](../debug-v216/en/diag-quest-stuck.md) — quest, stuck quest, objective, quest objective, journal, step, not credited
- [Missing loot, unexpected rate or wrong recipient](../debug-v216/en/diag-loot.md) — loot, drop, drops, prospecting, drop rate, missing loot, reward, bestiary
- [Spell refused, wrong damage or effect](../debug-v216/en/diag-spell.md) — spell, cast, damage, effect, ap cost, range, critical, wrong damage
- [Invisible or ghost player after map change](../debug-v216/en/diag-player-presence.md) — invisible player, ghost player, map change, teleport, presence, instance, invisible character
- [Fight stuck at the end or missing result screen](../debug-v216/en/diag-fight-end.md) — fight stuck, fight end, combat stuck, result screen, defeat, victory, last monster, fight never ends
- [Action unresponsive or works only on one version](../debug-v216/en/diag-protocol.md) — protocol, 3.6, 3.8, network message, packet, missing_mapping, missing_handler, unresponsive action, incompatible, version

## mechanism

- [Monster generation and replenishment](../debug-v216/en/flow-monster-spawn.md) — monster, spawn, subarea, respawn, group, astrub
- [Map loading and visibility](../debug-v216/en/flow-map-information.md) — map, actor, visibility, loading, npc
- [Combat loot and rewards](../debug-v216/en/flow-fight-rewards.md) — drop, loot, prospecting, xp, kamas, reward, grade
- [Equipping an item and syncing inventory](../debug-v216/en/flow-equipment.md) — inventory, equipment, equip, item, amulet, slot, uid
- [Quest progress and validation](../debug-v216/en/flow-quest-progress.md) — quest, objective, journal, step, validation, npc

## fast

- [Floor passage / grate](../debug-v216/en/floor-passage.md) — grate, trapdoor, fall, floor passage, 104599041
- [Missing dungeon exit NPC](../debug-v216/en/dungeon-exit-npc.md) — exit npc, bworkie, dungeon exit, after the boss, 104334851
- [Bin / unclickable object](../debug-v216/en/interactive-bin.md) — trash bin, trashbin, garbage bin, unclickable object, interactive object
- [Archmonster in dungeon](../debug-v216/en/dungeon-archmonster.md) — archmonster, archimonster, koolich, rare monster, unexpected monsters
- [Missing loot / drop chance](../debug-v216/en/loot.md) — loot, drop chance, prospecting, missing drop
- [Equipment rejected / inventory](../debug-v216/en/equipment.md) — equip, equipment, item slot, inventory
- [Quest objective stuck](../debug-v216/en/quest-progress.md) — quest, quest objective, quest progress
- [Ghost / invisible player](../debug-v216/en/player-presence.md) — ghost player, invisible player, map change
- [Spell rejected / wrong damage](../debug-v216/en/spell-cast.md) — spell cast, spell, damage, cast rejected
- [Fight stuck at end](../debug-v216/en/fight-end.md) — fight stuck, fight end, result screen, victory without results

## If no card matches
- [Projects / directories](../debug-v216/projects.md)
- [Exact method name](../debug-v216/symbols.md)
- [V214 impact fallback](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/README.md)
- [Machine-readable route index](routes.json)

Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.

[V219 scope](status.md) · [silent-return catalogue (JSON)](silent-rejects.json).
