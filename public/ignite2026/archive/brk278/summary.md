## Short Summary

Microsoft Ignite 2026 session BRK278 explores GitHub's advanced Copilot Code Review capabilities, detailing how an agentic ensemble architecture allows Copilot to read extensive repository context, leverage team customs, and evaluate pull requests. The speakers demonstrated major new announcements including cross-repo context, AI secret scanning, adaptive review effort tiers, and configurable real PR approvals. Attendees learned how Copilot bridges the gap from automated context gathering to confident, automated pull request sign-offs.

## Key Takeaways

- Three Review Effort Tiers & Adaptive Tier: Copilot code review provides Light ($0.25/review), Balanced ($1.50/review), and Max ($10/review) tiers, plus a new public preview 'Adaptive' tier that automatically assigns effort based on PR risk and complexity.
- Deep Agentic Context Exploration: Unlike basic diff reviewers, Copilot reads an average of 84 files in Balanced mode and 274 files in Max mode, alongside linked issues, titles, and descriptions.
- Cross-Repo Context & External MCP Integration: Newly in public preview at Ignite, Copilot pulls context from other dependency/documentation repositories and external services (Datadog, Sentry, Jira, Confluence, Microsoft Learn) via MCP servers.
- Dreaming & Custom Agent Skills: Copilot learns repeating team review patterns via 'Dreaming' (analyzing historical PR comments) and respects repository 'agent skills' (guidance files like Claude or Copilot markdown instructions).
- AI Secret Scanning: Introduced in public preview at Ignite, an optional AI secret scanning pass uses a proprietary AI classifier model to spot leaked secrets and attributes findings to the secret scanning agent.
- Configurable Real PR Approvals: Organizations and repositories can enable real Copilot PR approvals (off by default) to satisfy branch protection requirements and enable hands-off auto-merge workflows.
- ReviewBench & Repo Insights: GitHub open-sourced its evaluation benchmark at reviewbench.ai (measuring precision and recall against 200+ human-labeled PRs) and introduced repository Insights to track comment address rates (averaging 77%).
