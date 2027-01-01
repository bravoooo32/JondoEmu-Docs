# Work with a coding agent

From user intent to a tested patch: retrieval, evidence, impact and validation.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Working contract
The checked-out code is the source of truth. Official docs and AGENTS.md govern conventions. The AST index locates declarations and syntactic calls; it does not resolve overloads, reflection or dynamic dispatch. An indexed test is not an executed test.

## Change procedure
1. Identify the target client, protocol profile, symptom, expected behavior and local commit.
2. Search the message, handler, setting or method. Inspect the declaration, candidate callers and tests.
3. Read the actual bodies and applicable AGENTS.md. Follow the network/command entry, validation, mutation, persistence and reply/broadcast.
4. Identify the smallest patch and invariants (authorization, current actor, protocol compatibility, persistence). Prefer a public hook when appropriate.
5. Write a regression test that fails before the patch; run a targeted filter, relevant suite and client reproduction as needed.
6. Report paths/lines, diff, tests actually run and outstanding risks.

## Portable context
Extract JondoEmu-AI-Knowledge-v5.zip next to your clone, without replacing upstream AGENTS.md.
```bash
python locate.py RollLoot --repo /path/JondoEmu
python locate.py QuestObjectiveValidationRequest --repo /path/JondoEmu
python locate.py ExperienceBonusPercent --repo /path/JondoEmu
```
The result supplies candidates, source snippets, tests and calls to inspect. A mismatching commit is not presented as pinned source. The playbooks are starting points, not proof of exhaustive behavior coverage.

## Interactive indexes
- [Declarations and inspection](references.md)
- [Files and dependencies](fichiers.md)
- [Regression tests](test-index.md)
- [Syntactic calls](call-index.md)

V5: [Mechanisms](mechanism-index.md) · [Local documentation API](knowledge-api.md).


## Pinned sources
- [AGENTS.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L1)
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
