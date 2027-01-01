# V215 — deuxième audit (compiler-backed)

## Installation
1. Extraire le ZIP à la racine de JondoEmu-Docs et accepter le remplacement des fichiers portant le même nom. Ce correctif n'a pas de dossier public/.
2. Dans GitHub Desktop, commit `V215: capture actual compiler inputs`, puis Push origin.
3. Sur GitHub : Actions > V215 Semantic audit (manual) > Run workflow.
4. Attendre la fin, puis ouvrir cette nouvelle exécution.
5. Télécharger l'artefact **v215-semantic-audit-pass2** (même si le workflow est rouge) et le transmettre.

Le workflow est manuel, sans publication, et cible le commit amont
`41ae9815d52d44d9ccd346810010acb5da96aea5`, configuration Debug, profil par défaut, Linux.
Le workflow Pages existant peut être déclenché séparément par le push, mais aucun fichier public n'est modifié par ce patch.

## Pourquoi changer le workflow ?

Le premier audit restaurait les packages, sans compiler. Sur 50 projets détectés :
43 indexés, 7 exclus, 13 324 erreurs, 354 791 sites appel/construction résolus et
10 253 non résolus (97,1913 %). Le serveur Unity : 21 erreurs, 100 842 sites résolus
et 197 non résolus (99,8050 %). Ces chiffres sont des observations de l'analyse statique reconstruite.

Comparaison sur les 29 mêmes noms de projets que V214 : 1 021 → 1 163 erreurs.
La couverture des fichiers et les entrées de compilation peuvent différer.

Les diagnostics et le code amont montrent des mécanismes ignorés par le premier audit :
- `Jondo.Wakfu.Tests.csproj` déclare `<Using Include="Xunit"/>`; son fichier GlobalUsings généré n'était pas capturé. Les erreurs Fact, Theory et Assert sont nombreuses.
- `Jondo.Wakfu.Server.csproj` et plusieurs modules déclarent InternalsVisibleTo via MSBuild. Sans AssemblyInfo généré ni références compilées réelles, les tests rencontrent des CS0122.
- Les cibles GenerateGameBindings et GenerateConnectionBindings produisent les bindings protocolaires lors de la compilation.
- Des sources générées par Roslyn (notamment expressions régulières et UI Avalonia) et des points d'entrée de tests étaient absents.
Ces omissions sont des causes plausibles et documentées dans les entrées/diagnostics ; elles ne sont pas encore des résultats de correction.

## Ce que fait la passe 2

- Petit projet .NET 10 de prévalidation avec source generator GeneratedRegex, directives de compilation et global usings ; vérification de la reconstruction.
- Build réel prioritaire du serveur, puis de la solution, puis tentatives pour les projets manquants.
- Capture des arguments réels de Csc après CoreCompile, des sources Compile et références MSBuild, et des fichiers générés émis par le compilateur.
- Reconstitution Roslyn avec ces entrées, sans inventer des imports/attributs et sans balayer l'ensemble de obj. Les captures incomplètes ou ambiguës sont exclues et signalées.
- Rapport par projet, appels et constructions séparés, comptage des erreurs et comparaisons sur les projets communs.
- Les 7 projets clients net6.0 restent hors périmètre : ils dépendent notamment des assemblies correspondantes du client Dofus/MelonLoader, non fournies. Cela n'empêche pas la documentation du serveur.
- Les journaux, exclusions, diagnostics, symboles, relations et rapports sont exportés en artefact. Aucun test de jeu ou test d'intégration n'est exécuté.

## Validation et limites
Validation locale : syntaxe Python, XML, YAML, trois tests unitaires hors ligne, vérification des données historiques.
.NET n'est pas installé dans l'environnement de préparation. La prévalidation et la nouvelle compilation doivent donc être exécutées par GitHub Actions. Un résultat rouge ou partiel n'est pas une preuve d'amélioration.
La capture de Csc est plus fidèle mais reste une reconstruction statique, sans exécution des analyzers durant la reconstruction ni garantie de comportement runtime.
Ce patch ne remplace pas l'index V214 ni les pages. Ne publier un nouvel index qu'après examen de tous les résultats.
