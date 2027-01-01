# JSON data catalogue

Actual files and shapes, with filename-literal references in code.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Find a data file
The catalogue exposes shape, top-level entry count and sample structural keys without copying game data rows. For arrays, keys come from up to the first 100 rows. Filename-literal references are candidates, not proof of runtime access; a basename can map to multiple files. Three non-strict JSON files are flagged in the report.

See structured index: index/json-catalog.jsonl

## Pinned sources
- [Jondo.Unity.Core/Paths.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L59)
