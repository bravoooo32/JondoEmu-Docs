# PaquetesSinAtender — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./paquetessinatender.json) | [all static SQL references](../references/paquetessinatender.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Network/UnknownPackets.cs:268](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/UnknownPackets.cs#L268) — `Jondo.Unity.Server.Network.UnknownPackets.PrepararBase(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Opcode | TEXT | yes | — | — |
| RootField | INTEGER | yes | — | — |
| Kind | INTEGER | yes | — | — |
| Signature | TEXT | yes | — | — |
| Occurrences | INTEGER | yes | — | — |
| FirstSeen | TEXT | yes | — | — |
| LastSeen | TEXT | yes | — | — |
| MapId | INTEGER | yes | — | — |
| PayloadBytes | INTEGER | yes | — | — |
| SampleHex | TEXT | yes | — | — |
| Status | TEXT | yes | — | 'nuevo' |
| Notes | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Network/UnknownPackets.cs:352](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/UnknownPackets.cs#L352) — `Jondo.Unity.Server.Network.UnknownPackets.Initialize()` — `FROM PaquetesSinAtender`
- READ — [Jondo.Unity.Studio/Data/PacketObservations.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Studio/Data/PacketObservations.cs#L111) — `Jondo.Unity.Studio.Data.PacketObservations.LoadServerTable(string)` — `FROM PaquetesSinAtender`
- WRITE — [Jondo.Unity.Server/Network/UnknownPackets.cs:235](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/UnknownPackets.cs#L235) — `Jondo.Unity.Server.Network.UnknownPackets.Guardar(Jondo.Unity.Server.Network.UnknownPackets.Row)` — `INSERT INTO PaquetesSinAtender`
- WRITE — [Jondo.Unity.Server/Network/UnknownPackets.cs:343](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/UnknownPackets.cs#L343) — `Jondo.Unity.Server.Network.UnknownPackets.Initialize()` — `DELETE FROM PaquetesSinAtender`
- DDL — [Jondo.Unity.Server/Network/UnknownPackets.cs:268](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/UnknownPackets.cs#L268) — `Jondo.Unity.Server.Network.UnknownPackets.PrepararBase(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS PaquetesSinAtender`
- INDEX — [Jondo.Unity.Server/Network/UnknownPackets.cs:283](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/UnknownPackets.cs#L283) — `Jondo.Unity.Server.Network.UnknownPackets.PrepararBase(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE UNIQUE INDEX IF NOT EXISTS idx_paquetes_forma ON PaquetesSinAtender (Opcode, RootField, Kind, Signature)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("PaquetesSinAtender");
SELECT COUNT(*) FROM "PaquetesSinAtender";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
