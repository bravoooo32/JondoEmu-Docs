# Troubleshooting by symptom

Search a natural-language bug report, then verify hypotheses in the sources.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Find a guide

Describe the symptom, e.g. “monsters appear in the wrong area in Astrub”. Results are triage guides, not automatic diagnoses.

See structured index: index/diagnostics.json

## Method and AI

Guides distinguish data, server logic, persisted state and protocol. They are grounded in the pinned code, but do not prove the local cause.

Collect commit, client profile, expected and actual behavior and non-sensitive technical IDs. Reproduce in a test copy. Find the first incorrect state before editing. No server tests were rerun in V4.

```bash
python diagnose.py "Astrub monsters wrong zone" --lang en --json
```

## Guide index

- [Unexpected, missing or misplaced monsters](diag-monster-spawn.md)
- [Missing, invisible or inaccessible NPC](diag-npc-visibility.md)
- [Stuck quest or objective not credited](diag-quest-stuck.md)
- [Missing loot, unexpected rate or wrong recipient](diag-loot.md)
- [Spell refused, wrong damage or effect](diag-spell.md)
- [Invisible or ghost player after map change](diag-player-presence.md)
- [Fight stuck at the end or missing result screen](diag-fight-end.md)
- [Action unresponsive or works only on one version](diag-protocol.md)

## Pinned sources
