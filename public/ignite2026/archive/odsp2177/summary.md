## Short Summary

Microsoft Ignite 2026 session ODSP2177 demonstrates end-to-end Microsoft Teams private chat history migration between Microsoft 365 tenants using BitTitan's MigrationWiz. The session walks through preparing source and target environments with enterprise application registrations and service accounts, configuring MigrationWiz projects via auto-discovery, and executing migrations with rehydration and historical archiving. Viewers see how chats are successfully migrated between CozyMouse and Planium tenants, enabling users to continue active conversations and access full chat archives.

## Key Takeaways

- Uses BitTitan's MigrationWiz collaboration project type to perform tenant-to-tenant Microsoft Teams private chat history migrations between tenants (such as CozyMouse and Planium).
- Requires registering private chat history (PCH) enterprise applications via dedicated setup URLs on both source and target tenants with delegated access/admin consent, which should be removed post-migration.
- Mandates dedicated service accounts with active Teams licenses on both sides, with the source service account required to be a member of a security group named `MigrationWiz`.
- Supports automated user discovery in MigrationWiz by configuring an advanced option (`MigrationWiz Scoping Group`) pointing to a source security group containing the users to be migrated.
- Provides the "Add Selected Users to Hydrated Chats" option, which rehydrates chat history within the past 30 days into interactive chat windows so users can seamlessly continue conversations in the target environment.
- Automatically exports chat history older than 30 days into separate chronological HTML reference files that include all shared documents, links, and GIFs.
- Supports multi-pass incremental migrations to populate new chat items added since the initial run without performing deletions on the target environment.
