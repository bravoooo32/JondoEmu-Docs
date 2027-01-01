# Protocol mappings by version

Wire aliases and stable names explicitly declared per profile.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Find a message
Mappings come from upstream Mappings and Profiles, not traffic observation. Filter by profile to avoid mixing 3.6 and 3.8 aliases. Stable names can have multiple aliases; verify fields and oneofs in source.

See structured index: index/protocol-mappings.jsonl

## Diagnosis
Find the stable name, select target client profile, then trace dispatch in C# references. In the pack: `python impact.py ObjectUseRequest --kind message`.

## Pinned sources
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
- [Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6)
- [Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6)
