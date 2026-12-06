## Short Summary

In session THRSP1143 at Microsoft Ignite 2026, Stefan Goldberg (CPO at Act Security) discusses moving from traditional visibility-centric CSPM to an action-centric cloud security model to combat infrastructure debt and AI-driven threats. The session demonstrates how comparing configured versus observed access, modeling the cloud into a digital twin, and enforcing policies via native cloud controls (like Azure Policy and Terraform) removes entire attack paths without breaking production.

## Key Takeaways

- Traditional visibility-centric and misconfiguration-centric cloud security tools (providing long lists of alerts) fail in the era of AI and high-volume zero-days (such as October's 13,000 CVEs).
- Act Security's action-centric platform models the cloud as a digital twin combining read-only configuration snapshots with access usage logs to enable safe simulations and rollouts.
- Enforced actions are translated into Infrastructure as Code (IaC) or Terraform within CI/CD pipelines, allowing automatic rollbacks if errors occur.
- Security policies are structured across three distinct architectural layers: Layer 3 (external perimeter and data perimeters), Layer 2 (zone-to-zone segmentation and least-privilege ring-fencing), and Layer 1 (resource-level configuration like encryption, logging, and security services).
- The platform enables safe enterprise AI adoption by hosting agents in secure cloud sandboxes (e.g., using Foundry agent services) enforcing least agency, zero standing privileges, and managed identities.
- Campaigns translate high-level security intent into sequenced technical steps—such as converting public endpoints to private endpoints and managing automated exception workflows to prevent engineer friction.
