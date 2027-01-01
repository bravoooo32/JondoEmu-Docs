# Add an HTTP route

Separate Web API, control API, authentication and JSON contract.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
HaapiServer dispatches to WebApi.Handles/RespondAsync or ControlApi. WebApi.Read parses method, path and Bearer token; RespondAsync selects routes. Only checks method; Account and Administrator enforce access.

## Where to change
Add a route to the correct dispatcher; use the admin branch for privileged actions, validate JSON and reuse business services. Update docs/web-api.md. Mod routes can use RegisterAuthenticatedControlRoute.

## Diagnosis and invariants
Test incorrect method, missing/expired token, insufficient role, invalid body, missing resource and success. Do not expose secrets or bypass checks via test routes. The Web API is backend-oriented and sends no CORS header.

## Tests to run
WebApiTests: inspect fixtures and extend contract coverage before HTTP reproduction.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~WebApiTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/HaapiServer.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/HaapiServer.cs#L226)
- [Jondo.Unity.Server/Network/WebApi.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L42)
- [Jondo.Unity.Server/Network/WebApi.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L51)
- [Jondo.Unity.Server/Network/WebApi.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L78)
- [Jondo.Unity.Server/Network/ControlApi.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/ControlApi.cs#L69)
- [Jondo.Unity.Contract/IServerMod.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L82)
- [docs/web-api.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L1)
- [Jondo.Unity.Server.Tests/WebApiTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WebApiTests.cs#L1)
