## Short Summary

Microsoft Ignite 2026 session BRK319 introduces Codename MDASH, Microsoft Security's multi-model agentic scanning system built by the team behind DARPA's AI Cyber Challenge winners. The session demonstrates how MDASH orchestrates over 100 specialized AI agents and diverse models across a four-phase pipeline to uncover complex, chained vulnerabilities like BOLA and memory issues that traditional SAST tools miss. It also outlines operational guidance, GitHub Advanced Security integration, and seamless developer remediation workflows powered by Azure AI Foundry.

## Key Takeaways

- Codename MDASH is a multi-model agentic scanning system comprising over 100 specialized AI agents built by the team that won DARPA's $29.5 million AI Cyber Challenge.
- MDASH operates through a rigorous four-phase pipeline: preparation (attack surface mapping), scan (candidate findings), validation (debating agents arguing for/against findings), and deduplication.
- The system excels at uncovering deep, complex logic and memory flaws—such as Broken Object Level Authorization (BOLA), use-after-free, double-free, and remote code execution (RCE)—that traditional pattern-matching SAST scanners miss.
- MDASH functions as an exploratory security assessment tool that complements (rather than replaces) everyday gating tools like SAST and secret scanning, likened to visiting a dentist versus daily brushing and flossing.
- Security analysts can review prioritized high-fidelity findings in the portal and automatically generate pull requests with suggested remediation code for developers to apply via GitHub Copilot skills.
- MDASH integrates securely with Azure AI Foundry (supporting managed identities and ephemeral processing) and is expanding into GitHub Advanced Security deep scans and Project Perception's web pen test agent.
- Leveraging specialized models like the MAI Cyber series, organizations can scale scanning concurrency from 2 up to 20 concurrent scans while handling diverse languages across specialized and generalized sub-agents.
