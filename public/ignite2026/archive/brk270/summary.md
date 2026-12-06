## Short Summary

Session BRK270 at Microsoft Ignite 2026 demonstrates how the GitHub Copilot app enables developers and teams to scale software engineering through parallel coding agents and multi-repo orchestration. Presenters Pierce Bogan and James Clancy showcase features like Copilot Fusion, cloud agent sandboxes, custom canvases, agent merge, and enterprise connectors that take ideas from prompt to merged pull request. The session highlights real-world adoption, including how the GitHub team ported their agent runtime from TypeScript to Rust and how traditional enterprises like Macquarie Bank leverage the platform securely.

## Key Takeaways

- GitHub Copilot Agent Runtime Migration: The GitHub team successfully ported their Copilot Agent Runtime from TypeScript to Rust using the GitHub Copilot app, achieving an 18x faster boot time and 91% better performance with concurrent clients across 832,000 lines of production Rust code.
- Copilot Fusion & Multi-Model Orchestration: Blending multiple models from different providers (such as using thinking models for orchestrators and Copilot Fusion) achieves higher resolution rates and offline evaluation scores at more than half the cost of using Opus alone.
- Cloud Agents Infrastructure & Sandboxing: Cloud sessions run in secure, snapshotted sandboxes that start streaming tokens within 10 seconds, overcoming local hardware limits and enabling seamless work across devices including the new GitHub mobile app.
- Interactive Canvases and Custom UI Integrations: Custom extensible canvases provide two-way communication between agent sessions and UI components—supporting built-in and third-party integrations like Jira, Sentry, GitHub security recommendations, and iOS/Android simulator streams.
- Agent Merge for Automated PR Lifecycle: The agent merge feature monitors pull requests, resolves merge conflicts, addresses review feedback, pushes back on invalid suggestions, and auto-merges safe changes to accelerate code delivery.
- Automations for Continuous Hill-Climbing: Scheduled and event-driven automations (such as issue triage, daily debriefs, and self-healing CI loops) can continuously optimize engineering metrics, reducing CI time-to-green by 50% in two weeks.
- Connectors and Enterprise Managed Settings: Secure connectors provide single-sign-on integration with external sources like Sentry and Azure data sources across all clients, while enterprise-managed settings enable organizations like Macquarie Bank to curate plugin marketplaces and enforce governance models.
