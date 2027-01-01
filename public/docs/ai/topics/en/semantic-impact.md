# Semantic change impact

Roslyn-bound relationships, uses, writes and direct calls.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Find a symbol
The index combines Roslyn and AST declarations. Binding uses compilable source, evaluated MSBuild parameters, restored NuGet references and existing generated source (default profile). This read-only reconstructed compilation does not execute analyzers or generators; diagnostics are retained. A bound relationship is not proof of dynamic execution.

See structured index: index/knowledge.sqlite

## AI retrieval
In the V3 pack, run `python impact.py RollLoot --depth 2` to retrieve incoming/outgoing relations and candidate tests. Distinguish source-bound targets from assembly targets joined by documentation ID. Unmapped targets remain in the database. Dynamic calls, reflection and other profiles need further verification.

## Pinned sources
- [AGENTS.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L1)
- [Directory.Build.props:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Directory.Build.props#L16)
