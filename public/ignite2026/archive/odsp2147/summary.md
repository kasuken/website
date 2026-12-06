## Short Summary

This Microsoft Ignite 2026 session demonstrates how to install and configure Devolutions Server from scratch as a self-hosted Privileged Access Management (PAM) solution. The presenter walks through installing the management console, setting up IIS prerequisites, configuring Active Directory integration, importing users and domain containers, discovering privileged accounts, and connecting them via Remote Desktop Manager (RDM). Ultimately, it highlights an end-to-end workflow for securing enterprise infrastructure while keeping administration straightforward.

## Key Takeaways

- Demonstrates an end-to-end installation of Devolutions Server from a clean Windows environment using IIS and Kestrel web servers.
- Utilizes Active Directory (AD) for service accounts and identity management, requiring only read permissions for users and groups.
- Features an in-app "Onboarding" guide and the ability to start a 30-day trial for up to 5 users directly via "Administration" -> "Licenses".
- Performs automated account discovery by browsing domain containers (e.g., North America / Privileged Account / Yellowknife) to locate and import managed accounts.
- Supports advanced PAM vault creation with password reset features upon account import to ensure the PAM solution takes full ownership of credentials.
- Integrates with Remote Desktop Manager (RDM) to link entries to specific privileged accounts and support checkout request workflows (e.g., checking out credentials for 30 minutes).
- Requires configuring IIS bindings with valid SSL certificates, updating application pool identities (e.g., survey dvls), and applying least privilege database credentials.
