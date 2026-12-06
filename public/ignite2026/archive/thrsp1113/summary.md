## Short Summary

In this Microsoft Ignite 2026 session, Chain Guard's Chuck Friedman explores how AI coding agents accelerate development while introducing massive supply chain security risks through unchecked open-source dependencies. The session demonstrates why traditional scan-and-patch approaches fail against advanced AI-powered attacks and showcases Chain Guard’s catalog of over 3,300 hardened, near-zero-CVE container images. It highlights native integrations with Azure Kubernetes Service (AKS) and Microsoft Defender for Cloud, enabling teams to secure agentic workflows, automate compliance, and eliminate tedious vulnerability triage.

## Key Takeaways

- Agentic Code Explosion & Increased Attack Surface: Tools like GitHub Copilot, Cursor, and Cloud Code have increased code volume by up to 10x, causing NPM downloads to jump 2.6x and exposing projects—where 98% of built code relies on open source—to AI-driven attacks targeting dormant vulnerabilities.
- Unsustainability of Scan-and-Patch: Traditional build-and-scan cycles are overwhelmed by exponential AI code generation and zero-day vulnerabilities, making reactive patching ineffective at scale compared to proactive source security.
- Chain Guard Hardened Container Catalog: Chain Guard provides over 3,300 container images (covering Python, Go, .NET, Nginx, PyTorch, and FIPS-compliant variants) rebuilt daily from upstream with non-essential components removed, successfully reducing a sample agent-generated Python app's CVE count from 162 down to 0.
- Azure and Microsoft Defender for Cloud Integration: Chain Guard is available in the Azure Marketplace, runs natively on Azure Kubernetes Service (AKS) Automatic, and pairs with Microsoft Defender for Cloud to maintain visibility and drastically lower alert noise.
- New SDLC Tooling and Migration Capabilities: Chain Guard introduced developer tooling including Chain Guard Checks, Workspaces, and Gardener for migration to support end-to-end secure-by-default workflows.
- Reclaiming Developer Hours: Organizations adopting trusted open source reclaim approximately 10,000 developer hours annually by eliminating tedious CVE triage and remediation cycles, redirecting effort toward feature innovation.
- Automated Compliance and Provenance: Chain Guard automatically generates cryptographically signed Software Bills of Materials (SBOMs), build provenance, and compliant images supporting FedRAMP, FIPS, and SOC 2 standards.
