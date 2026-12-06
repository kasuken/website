## Short Summary

Harald Kirschner and Ross Wollman from the VS Code team show how to create agent skills, evaluate them like engineering artifacts, and distribute them across an organization with GitHub Copilot. They explain how AGENTS.md, skills, hooks, connectors (MCP), canvases and settings fit together, use agents to author a PR-description skill live, demonstrate eval results posted on pull requests, and walk through plugin marketplaces, managed settings, team-level and repo-level rollout, cloud automations, canvases and usage metrics.

## Key Takeaways

- Keep AGENTS.md minimal: it is a navigational map loaded every turn, while skills are lazy-loaded from their description and invoked automatically or as slash commands.
- Don't hand-write skills: have the agent draft them from past sessions, good and bad examples, or several output variants, then converge on the best one.
- Treat shared skills as engineering artifacts and run evals with and without the skill, including negative cases; evals can post results on PRs, such as a 6% token reduction without quality loss.
- Avoid growing skills with one-off "if this, don't do that" rules; newer models need less guidance, so encode only your team's distinctive taste.
- Package skills, MCP servers, hooks and extensions as agent plugins with names and versions, and publish them through a plugin marketplace; GitHub provides a plugin-marketplace starter template.
- Roll out through layered governance: enterprise managed settings (default model, sandboxing, support URL, forced plugins), organization teams that enable plugins by default, and repo-level marketplaces for monorepos.
- New strict plugin-only customization settings let admins allow only approved MCP servers and primitives on user machines.
- Start small: pick one or two problems that bother your team, such as PR descriptions or accessibility, and build a high-quality skill for those first.

## Demos

- Agent-driven dogfooding: a "Blobby Sandbox" skill starts a micro VM, installs the latest VS Code build, clicks through it with computer use, and lets the user triage findings and file issues from a QA canvas.
- A PR-description skill produces short PRs with annotated demo videos, before/after notes and quick repro steps instead of walls of validation commands.
- Repository automations record demo videos for every PR and run nightly self-hosting passes that file well-formatted issues.

## Connectors, Canvases and Cloud Sessions

- Copilot connectors are MCP-based integrations, such as Figma and Slack, with authentication managed by GitHub; cloud sandboxes and automations can use the same connectors.
- Canvases are rich, bidirectional UIs backed by the full Copilot SDK. They run in VS Code and the GitHub Copilot app, can be created by prompting, and can be shared through plugins; GitHub Security and Azure DevOps already ship features as canvases.
- Customizations roam to cloud sandboxes and personal cloud dev environments, so work can continue away from a laptop.

## Measuring Adoption

- Enforce OpenTelemetry through managed settings to analyse prompts, tool calls and outcomes at scale.
- The GitHub usage metrics API reports per-user, per-day use of skills, custom agents, MCP servers, slash commands and plugins.
- "Dreaming" analyses past sessions across a repository to find agent failures and propose better memories, skills, instructions and review guidance.
