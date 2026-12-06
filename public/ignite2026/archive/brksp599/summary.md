## Short Summary

This Microsoft Ignite 2026 session, presented by PwC and Microsoft leaders Joe Ponder, Greg Inks, and Gokul Rakharaman, addresses five common pitfalls in Azure landing zone deployments: governance that hinders innovation, inadequate identity and network sizing, policy sprawl and lifecycle mismanagement, overlooked operating models and ownership seams, and foundations unprepared for AI-driven operations. The speakers share real enterprise stories and practical strategies—such as treating policies and landing zones as evolving products, implementing rigorous exception management, and safely onboarding AI agents—to build resilient cloud foundations.

## Key Takeaways

- Brownfield-to-greenfield migrations often fail because established security baselines and ingress/egress network paths change, causing existing apps to break unless exceptions are managed by risk with expiration dates and designated owners.
- Large-scale cloud migrations (e.g., 50,000 cores across 400-500 applications) frequently fail due to inadequate IP CIDR sizing and failure to account for reserved IP addresses, subnet requirements, and transition/coexistence phases.
- Security policies and control frameworks must be treated as living products with a complete lifecycle (version control, impact analysis, testing, and rollback capabilities) rather than one-off static rules.
- Organizational silos and overlooked ownership seams between network, security, infrastructure, and application teams lead to prolonged troubleshooting times during incidents, highlighting the need for clear RACI documentation, cross-functional ownership, and end-to-end telemetry.
- AI agents (such as the Azure SRE agent) are beginning to operate cloud environments and landing zones, but they risk causing catastrophic failures if underlying infrastructure-as-code (Terraform/IaC), network capacity constraints, and intent are not explicitly codified and guarded.
- AI agent autonomy should be earned incrementally—starting with compliance auditing and read-only diagnostics in lower environments, progressing to supervised execution, before granting full remediation capabilities.
- Temporary production exceptions are rarely temporary and often become permanent risks; organizations must establish rigorous policy lifecycle management and tracking rather than relying on unmonitored exceptions.
