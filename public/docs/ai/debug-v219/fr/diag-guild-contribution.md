# Contribution de kamas de guilde : MAX / validation sans effet

**V219 · 41ae9815d52d44d9ccd346810010acb5da96aea5 · source-reviewed-runtime-unverified**

## Cause vérifiée (statique)
MAX sélectionne plusieurs unités (exemple : 4 unités = 40 000 kamas), puis Valider ne produit aucun effet. Au commit audité, tout nombre autre que 0 ou 1 est rejeté sans réponse de succès. Le test existant impose même le refus de 2. La valeur réellement envoyée par le client reste à capturer.

[GuildHandler.ContributeAsync / ContributionCount](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1361)

## Chemin du code
Requête typée → dispatch → vérifications du handler → compteur et solde de guilde → sauvegarde du personnage → activité, jetons et événements de réponse. Le code s’arrête avant toute mutation si la première garde rejette le lot.

- [InteractionMessages.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/InteractionMessages.cs#L17) — record GuildContributionRequest(int ContributionCount)
- [GuildDispatch.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GuildDispatch.cs#L35) — case GuildContributionRequest contribution:
- [GuildHandler.cs:1358](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1358) — public static async Task ContributeAsync(
- [GuildStore.cs:1104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1104) — public static int Contribute(long characterId, long guildId)
- [DatabaseManager.cs:3320](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3320) — internal static void SaveCharacter(SessionState state)
- [GuildActivity.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L236) — public static Credited Credit(
- [GuildMissionWatcher.cs:302](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildMissionWatcher.cs#L302) — public static async Task GiveTokensAsync(
- [Messages.cs:2160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/Messages.cs#L2160) — record GuildContributionResultEvent(long Kamas
- [Messages.cs:1605](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game/Messages.cs#L1605) — record GuildContributionLeftEvent(int ContributionLeft)

## Rejets silencieux identifiés
- [guild-contribution-count](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1361) — Le nombre doit être 0 ou 1 ; un lot de 2 à 5 est rejeté.
- [guild-contribution-membership](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1364) — Personnage absent ou hors guilde.
- [guild-contribution-funds](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1365) — Solde inférieur à 10 000 kamas.
- [guild-contribution-tier](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1367) — Aucun palier d’activité choisi.
- [guild-contribution-quota](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L1370) — Aucune contribution restante (retour -1 du stockage).

## Données et stockage
1 unité = 10 000 kamas personnels, 10 kamas de guilde, 10 jetons et 100 points d’activité (plafonds applicables). Max 5 unités par semaine, remise à zéro mardi selon WeekOf. Contrôler le schéma SQLite réel et les valeurs avant/après; ne pas modifier la base pour contourner le quota.

[`GuildContributions`](../../sql-v217/tables/guildcontributions.md) · [`Guilds`](../../sql-v217/tables/guilds.md) · [`Characters`](../../sql-v217/tables/characters.md) · [`GuildMembers`](../../sql-v217/tables/guildmembers.md) · [`GuildActivityWeeks`](../../sql-v217/tables/guildactivityweeks.md) · [`GuildTokenWeeks`](../../sql-v217/tables/guildtokenweeks.md)

[GuildStore.cs:1079](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1079) · [GuildStore.cs:1088](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1088) · [GuildStore.cs:1084](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1084) · [GuildActivity.cs:251](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L251) · [GuildActivity.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L97)

## Preuves à recueillir
Comparer 1 puis MAX avec un palier déjà choisi et un solde suffisant; recueillir client exact, nombre décodé, compteur restant et soldes avant/après. Si aucune requête n’arrive au handler, diagnostiquer le protocole. Ne pas conclure du screenshot seul.

## Correctif minimal proposé
Correctif proposé (non présent dans le commit référencé) : normaliser 0→1, valider 1…5 et le quota restant, vérifier le coût total, mettre à jour le compteur et le crédit de guilde dans la même transaction, multiplier les points/jetons et préserver le plafonnement. Vérifier le sens de Kamas du résultat agrégé avec une vraie capture client. La sauvegarde du personnage et les récompenses restent des opérations séparées dans le patch minimal.

## Tests existants (lus, non exécutés)
Le test historique refuse 2; adapter uniquement cette attente. Ajouter MAX=4 après une unité, refus sans débit si solde/quota insuffisant, valeurs négatives/hors limite, persistance, remise à zéro et plafonds. Aucun test C# ou client exécuté dans cette fiche.
- [GuildRequestTests.cs:263](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildRequestTests.cs#L263) — public async Task Tier_preserves_both_lists_and_reply_uid_and_unsupported_counts_do_not_charge(
- [GuildStateFlowTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildStateFlowTests.cs#L169) — public async Task Contribution_keeps_result_then_typed_allowance_then_milestone_header
- [GuildTests.cs:482](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildTests.cs#L482) — public void Contributions_feed_the_guild_kamas_and_the_shop_spends_them(
- [GuildActivityTests.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildActivityTests.cs#L94) — public void Activity_gives_tokens_points_and_milestones(
- [ReviewedCandidateMappingsTests.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/ReviewedCandidateMappingsTests.cs#L121) — public void Contribution_counter_moves_from_tag_two_to_tag_three(

## Limites
Static source evidence only; no live data, client capture, game execution or compiled verification. [JSON](../cards/diag-guild-contribution.json) · [silent-return catalogue](../silent-rejects.json).
