## Short Summary

Microsoft Ignite 2026 session BRK274 explores how GitHub Copilot in VS Code bridges agentic workflows with the familiar code editor experience. Presenters Haley Victory and Justin demonstrate new capabilities like the Agent Host Protocol (AHP), the dedicated Agents Window for multi-repository session management, model comparison views, and Copilot Fusion routing. Attendees learn how to transition seamlessly from hands-off agent execution to hands-on editing, debugging, and pull request management without leaving VS Code.

## Key Takeaways

- Agent Host Protocol (AHP): A shared language and persistent backend that keeps agent sessions, tool activities, and approvals in sync across VS Code, the mobile app, and GitHub.com.
- Agents Window: A centralized, chat-centric workspace in VS Code that aggregates multiple sessions across workspaces and repos, notifying users when attention is required.
- Model Comparison & Harnesses: Built-in parallel model evaluation (comparing models like Claude Sonnet 5.5, GPT-62 Astra, and MAI Code 2) managed by a judge/synthesizer to optimize for duration, token spend, or cost, with the ability to switch harnesses mid-session.
- Copilot Fusion: An intelligent model router that coordinates single, cascade, or multi-pass workflows (draft, main, review) depending on task complexity to optimize quality and AI credit consumption.
- Integrated Playwright Browser & UI Mockups: Agents can directly interact with a shared integrated browser to run tests (like taking the site quiz), add specific HTML/CSS elements to chat context, and render markdown or declarative UI mockups before applying changes.
- Customization & Gamification: Support for community canvases (like Awesome Copilot), custom skills (such as adversarial 'Council Review' with sub-agents), MCP servers, plugins, and gamified achievements featuring 'Blobby' the VS Code pet with unlockable hats.
- End-to-End Pull Request Workflow: The ability to create PRs directly within the Agents Window, monitor pipeline checks, view comments from team members or Copilot code review, and trigger agent auto-merge until CI passes.
