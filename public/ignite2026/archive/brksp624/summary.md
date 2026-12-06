## Short Summary

This Microsoft Ignite 2026 session explores how autonomous coding agents like Claude Code running on Microsoft Foundry transform software development by shifting engineers from writing code to defining goals, guardrails, and automated review loops. The speaker demonstrates taking a feature ticket from local development to production through inner and outer loops, utilizing advanced scaffolding, skills, stop hooks, and deterministic sandboxes. It illustrates how Anthropic scaled merge velocity from 2,500 to 30,000 daily pull requests while maintaining rigorous quality and security standards.

## Key Takeaways

- Anthropic scaled its internal pull request merge velocity from 2,500 PRs per day in May to 30,000 per day in September 2026 through Claude Code adoption.
- Demos showcased Claude Code running on Microsoft Foundry integrated with Azure DevOps MCP servers and authenticating via Entra ID without storing API keys.
- Context gaps beyond the repository are bridged using concise CLAUDE.md files (under 200 lines) and triggerable workflow skills with YAML front matter.
- Stop hooks executing validation scripts (exiting with code 2 to pass errors back to Claude) prevent agents from marking incomplete work as finished.
- Sacred files and risky operations are protected using deny rules, pre-tool use hooks, and OS-level sandboxes (requiring WSL2 on Windows).
- Long tasks use the slash goal command, parallel sessions in Git worktrees, and read-only reviewer sub-agents to catch edge cases like unbounded page sizes.
- The outer loop features GitHub Actions on Foundry, CI parity with local hooks, and Anthropic's managed Claude Code Review running adversarial multi-agent reviews with background auto-fix routines.
