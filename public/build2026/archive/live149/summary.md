## Short Summary

Burke Holland and Pierce Boggan kick off Day 2 of Microsoft Build 2026 by recapping Day 1's major developer announcements across GitHub Copilot, VS Code, and Microsoft AI models. The conversation centers on three flagship launches: the new desktop GitHub Copilot app, the GitHub Copilot SDK, and Microsoft's first from-scratch coding model, `MAI-Code-1-Flash`. Along the way, the speakers share pragmatic perspectives on multi-agent concurrency limits, outcome-focused development workflows, and upcoming Build Day 2 sessions such as the VS Code team's AI adoption talk and the Copilot game show.

## Key Takeaways

- **GitHub Copilot app**: Introduced as an agent-native desktop experience (neither an editor nor a CLI) that intentionally backgrounds code to keep developers outcome-focused, handling backlog triage, Git worktree-isolated agent sessions, PR finishing, and one-click browser verification.
- **Practical agent concurrency**: Pierce Boggan pushes back on the social-media hype of running 50 agents simultaneously as "performative productivity," noting that three to four batched parallel tasks is a realistic cognitive limit before losing track of work.
- **GitHub Copilot SDK**: Extracts the core agent loop (prompts, tools, context) and runtime powering GitHub Copilot CLI—backed by offline evaluations and lab collaborations—so developers can embed it into any application or build personal assistants.
- **MAI-Code-1-Flash model**: Microsoft's first coding model built entirely from scratch (distinct from earlier fine-tunes like Raptor Mini on GPT-5 mini), positioned in the fast, efficient Haiku class and specifically trained on GitHub Copilot's tools and agent trajectories.
- **Adaptive solution-length training**: `MAI-Code-1-Flash` dynamically adjusts response verbosity based on prompt intent, rolling out gradually in the VS Code model picker and Auto mode.
- **Day 2 highlights mentioned**: Includes the VS Code team's AI adoption story breakout session (with Pierce Boggan and Josh), a 45-minute live vibe-coding Copilot game show co-hosted with Kent C. Dodds, and monthly VS Code release livestreams for keeping up with rapid shipping.
