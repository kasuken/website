## Short Summary

Harald Kirschner of the VS Code team shows Burke Holland the new Agents window, a different form factor of the same VS Code app for managing agent sessions across multiple workspaces, worktrees and remote machines. They discuss remote access via dev tunnels, the unsolved problem of context switching between agents, a hook that speaks a summary when an agent finishes, and cost-saving tips. The main cost recommendation is to plan with a bigger model and implement with the Otto routing model.

## Key Takeaways

- **Agents Window**: Same VS Code app and theme, with more extension support coming, but focused on agents. It shows all workspaces and the agent sessions running in PRs, worktrees and remote machines in one place, like an orchestration control center. It was previously named Sessions, and a separate app was used for a while.
- **Why It Exists**: User research shows people still need the code editor to build a mental picture, but switching among VS Code windows when running agents across projects adds overhead.
- **Where Sessions Run**: A new session can target Local, a GitHub repo, or Remote. Kirschner uses a dev tunnel to his home desktop, which you can enable from the gear menu or with `code tunnel`, signing in with GitHub or Microsoft.
- **Unsolved Problem**: Managing many agents and the context switching that burns people out. Current session lists are sortable by time and workspace, similar to other tools.
- **Knowing When Agents Finish**: Kirschner uses a "speak summary" hook with local speech models. When Autopilot calls its task-complete tool, the computer speaks what it did.
- **Otto Model**: A routing model that chooses a model by task complexity and gives a 10% discount, including routing to newer models. His recommendation is to use a bigger model for planning and Otto for implementation.
- **Cost Visibility Idea**: Holland suggested showing token savings versus running a big model like Opus 4.6. Kirschner said this could be shown in hindsight, and points to release notes for cost and token-saving changes.
