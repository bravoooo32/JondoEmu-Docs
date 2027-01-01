# V216 audit and scope

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5; default/Debug/Linux. Roslyn V215 Pass 2.

- 43/43 eligible projects indexed; 7 client mods excluded.
- 97,149 declaration occurrences; 721,974 exported graph occurrences.
- 286,571 / 327,512 assembly-bound occurrences uniquely joined using assembly and documentation ID; 6 ambiguous, 40935 unmapped. This is a static join, not runtime equivalence.
- 364552 resolved, 492 reported unresolved; 487 are nameof expressions; generic or dynamic remaining cases are classified separately in status.json.
- 0 reconstruction errors; 18 reconstruction warnings. 8/11 build attempts succeeded; three test project builds failed due to missing client DLL copies. No tests were run.
- 23 topic routes, 69 language-specific compact cards, 147 individual impact-root cards, 23168 non-test method lookup entries. Existing descriptions come from V212/V213; their claims were not re-executed.
- Graph index covers unambiguous evidence mappings; each root card selects up to 3 distinct peers each way and does not prove absence of additional dependencies.

See [machine status](status.json) for exact coverage and excluded projects. No claimed token savings until paired benchmarks.
