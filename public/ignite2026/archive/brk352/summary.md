## Short Summary

Microsoft Ignite 2026 session BRK352 explores how Microsoft Fabric provides a secure, reliable, and unified data platform designed to power mission-critical data and AI applications in the agentic era. The presenters demonstrated end-to-end capabilities spanning developer automation with GitHub Copilot, advanced capacity management with on-demand billing and overage protection, and comprehensive governance through the OneLake catalog and AI-driven governance skills. They also detailed how Fabric engineering achieves a 50x scale increase using isolated stamps, strict safe deployment procedures, and internal AI monitoring agents.

## Key Takeaways

- GitHub Copilot & Fabric Copilot Integration: Developers can use Fabric skill plugins within GitHub Copilot and Fabric Copilot to automatically architect solutions (such as medallion architectures), generate transformation notebooks, and build Power BI reports.
- Deployment Plans & API Expansion: Deployment plans are now in public preview to visually define deployment sequences for CI/CD and Git integration, while API request limits have been expanded 50x to 500 requests per minute per user.
- Flexible Capacity Pricing & Overage Protection: Capacity overage protection (GA) acts as a seatbelt allowing capacities to scale on pay-as-you-go over a 24-hour window, complemented by F0 on-demand billing and hybrid billing modes for spiky workloads.
- Workspace-Level Surge Protection & Mission-Critical Workspaces: Admins can configure workspace-level surge protection to prevent noisy neighbors and mark critical workloads (like medical safety reporting) as mission-critical to exempt them from throttling.
- OneLake Catalog & Unified Governance: The OneLake catalog integrates with Microsoft Purview security to offer granular item-level table discovery, data previews, tagging, certification, and third-party enterprise catalog integration with Collibra and Atlan.
- AI-Powered Governance Skills: Governance skills can autonomously scan tenants, identify missing descriptions that hinder user and agent context, propose metadata updates, and map data to business domains.
- 50X Platform Scalability & Resilient Engineering: Fabric supports massive agentic scaling by eliminating single points of failure, reducing blast radii via isolated stamps, enforcing gradual safe deployment procedures starting from small stamps, and utilizing internal AI agents for incident detection and mitigation.
