## Short Summary

In session BRK269 at Microsoft Ignite 2026, GitHub and Hewlett Packard Enterprise (HPE) demonstrated how HPE scaled software engineering using AIMS (AI Management System), a unified agentic platform built on top of GitHub Copilot. The speakers showcased how AIMS supports over 1,000 engineers working in a non-native GitHub monolithic repository of over 350K files through full repo mirroring, two-pass adversarial triage, automated fixes, and custom MCP integrations. Additionally, GitHub announced updates including the Microsoft Copilot SDK harness, Copilot Memory, and Azure DevOps support in the GitHub Copilot app.

## Key Takeaways

- HPE developed AIMS (AI Management System) as a unified VS Code extension and CLI platform built on top of GitHub Copilot, serving over 1,000 engineers across the CX switching software team.
- To overcome local context limits in their 350k+ file monolithic repository, HPE mirrored their non-native GitHub source repo into GitHub to achieve full repository indexing.
- AIMS implements a two-pass adversarial triage process—where a second AI model challenges the initial AI triage outcome—combined with post-closure ground truth evaluation dashboards, achieving 84% triage accuracy in October.
- Autonomous bot workflows and automated triage/fixes enabled HPE to reduce their mean time to resolve (MTTR) by 64% (dropping from 87 days down to 31 days).
- GitHub announced the unification of its agent harness into the Microsoft Copilot SDK, sharing consistent agent loops, memory, and telemetry across VS Code, GitHub PR reviews, and Microsoft Copilot apps.
- GitHub highlighted Copilot Memory (enhancing developer personalization in 93% of sessions and reducing token usage by 42%) and the newly launched Azure DevOps support in the GitHub Copilot app.
- HPE enforced strict governance and cost control by pinning specific workflows (like documentation) to lower-cost LLMs and utilizing Power BI dashboards to track credit usage, token consumption, and ROI.
