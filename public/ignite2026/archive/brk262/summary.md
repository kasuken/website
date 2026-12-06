## Short Summary

This Microsoft Ignite 2026 session explores enterprise-wide agent governance, security, and FinOps cost management, focusing on Copilot Studio agents across the Power Platform and Microsoft Admin Center (MAC). Speakers demonstrated layered governance models, natural language admin tools, environment-centric and user-centric spending policies, and real-time token/credit optimization. Lumen shared its enterprise deployment practices, highlighting how organizations balance maker autonomy with centralized IT control.

## Key Takeaways

- Layered governance architecture combines the Power Platform Admin Center (PPAC) for maker environments, Entra for identity and access packages, Purview for compliance and data labeling, Defender for threat detection, and Agent 365 in the Microsoft Admin Center (MAC) for tenant-wide observability.
- Transition of cost controls to MAC enables unified spending policies, default limits, and flexible scoping—supporting both resource-scoped (environments and production agents) and user-scoped identity policies.
- Power Platform Reporting API (Public Preview) provides granular programmatic usage data by user, agent, feature, and day, allowing administrators to track model usage (e.g., Sonnet vs. Astra) and feature-level credit consumption.
- Natural language admin tooling allows IT administrators to use built-in Copilot plugins and APIs to query tenant environments, generate executive summaries, and create spending policies on the fly.
- Maker-level credit visibility inside Copilot Studio gives makers real-time feedback on token consumption during preview interactions and evaluation (eval) runs, enabling them to optimize test cases and credit usage prior to deployment.
- Unified billing and flexible credit pooling in MAC treats capacity packs and pay-as-you-go credits consistently, automatically consuming capacity packs first before rolling over to pay-as-you-go.
- Lumen's enterprise strategy utilizes personal developer environments with advanced connector policies for innovation, coupled with VP-approved, pay-go funded production environments protected by 80% budget alert thresholds for mission-critical assets like Ask HR.
