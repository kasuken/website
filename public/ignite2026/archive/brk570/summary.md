## Short Summary

Microsoft Ignite 2026 session BRK570 explores how professional developers can integrate familiar pro-code practices like GitHub repo-backed development, agentic editing, and CI/CD pipelines into Copilot Studio. Speakers Seth Bacon and Matt Barber demonstrated how to bridge low-code UIs with local developer tools—such as the new Ms. Agent CLI and VS Code extensions—to manage, test, and deploy agents across multiple environments. Practical demonstrations included migrating existing cloud agents into Git repositories and building complex custom-connector agents like an NHL news desk and an FAA airport weather brief.

## Key Takeaways

- The transition to the GitHub-backed 'Microsoft Copilot Harness' unlocks advanced capabilities for managing complex agent topics, workflows, and orchestrations compared to standard harnesses.
- The introduction of the purpose-built 'Ms. Agent CLI' streamlines developer workflows, handling agent creation, local testing, and evaluation execution while separating from PAC (Power Platform CLI) administrative functions.
- The official VS Code extension includes a Copilot Studio language server that provides syntax detection, visual agent workflow modeling, and connection configuration directly within the editor.
- Developers can apply a true GitOps software development lifecycle (SDLC) by cloning brownfield Copilot Studio solutions into Git repositories, branching, and executing pull requests.
- Multi-environment deployments (dev, test, prod) can be managed via the CLI and Git workflows, supporting automatic publishing to multiple channels simultaneously (such as Teams and Copilot).
- Non-interactive testing via the CLI (`--json non-interactive`) returns raw activity event streams for automated agent analysis and refinement.
- Demonstrated real-world projects included an NHL news desk agent pulling public statistics and an FAA weather brief agent interfacing with legacy government aviation weather and NOTAM systems.
