# Ajouter un réglage serveur

Propriété, valeur par défaut, lecture, écriture et consommateur réel.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
ServerSettings.Current utilise Load ; LoadAtStartup et Read sont des chemins de chargement, Save persiste les réglages. UseForTests permet d’installer des réglages dans les tests. ModSettings dispose de son propre chemin de lecture.

## Où modifier
Ajouter une propriété cohérente au modèle et identifier le consommateur métier précis ; décider si le réglage affecte un redémarrage ou une lecture live en examinant ce consommateur. Pour un mod utiliser sa configuration dédiée, pas un champ global arbitraire.

## Diagnostic et invariants
Tester fichier ancien sans propriété, valeur par défaut, valeur incorrecte, aller-retour lecture/écriture et comportement métier. Examiner UI ou API de configuration si elle expose ce réglage ; ne pas supposer la mise à jour live.

## Tests à exécuter
ModConfigFilesTests et ModSettingsSchemaTests pour les réglages de mods ; ajouter un test du système métier ciblé pour un réglage global.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~ModConfigFilesTests|FullyQualifiedName~ModSettingsSchemaTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/ServerSettings.cs:282](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L282)
- [Jondo.Unity.Server/ServerSettings.cs:320](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L320)
- [Jondo.Unity.Server/ServerSettings.cs:336](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L336)
- [Jondo.Unity.Server/ServerSettings.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L427)
- [Jondo.Unity.Server/ServerSettings.cs:476](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L476)
- [Jondo.Unity.Server.Tests/ModConfigFilesTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ModConfigFilesTests.cs#L1)
- [Jondo.Unity.Server.Tests/ModSettingsSchemaTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ModSettingsSchemaTests.cs#L1)
