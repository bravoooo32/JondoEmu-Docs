# Déboguer un message réseau

Du message refusé au profil, au dispatch et aux événements.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
GameNodeProxy décode les trames et consigne les rejets avec RequestDiagnostics. À partir du message typé, il essaie les dispatchers ; PlayerActionDispatch utilise GameEntryDispatch.IsAllowed puis SessionContext.Push. GameSession.SendAsync émet un événement.

## Où modifier
Repérer le type exact dans Protocol.Game ou Protocol.Connection et le profil dans docs/protocol-targets.md. Si le décodage échoue, vérifier mapping et profil avant le handler ; si le handler est absent, ajouter le dispatch au composant concerné.

## Diagnostic et invariants
Conserver les identifiants de corrélation, phase de session et version du client. Ne pas considérer un alias d’un autre profil comme prouvé. Vérifier autorisation avant mutation et forme du message de retour. Ne jamais journaliser des secrets.

## Tests à exécuter
RequestDiagnosticsTests et tests de dispatch appropriés ; pour un mapping, projet Protocol.Game.Tests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~RequestDiagnosticsTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:570](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L570)
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L9)
- [Jondo.Unity.Server/Network/GameEntryDispatch.cs:8](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryDispatch.cs#L8)
- [Jondo.Unity.Server/Network/GameSession.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L152)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13)
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L1)
