## Short Summary

Burke Holland and Seth Juarez discuss where the new GitHub Copilot desktop app fits alongside the Copilot CLI and agents in VS Code. Juarez demos the app's multi-project home view, Quick chats, one-click repo access in a worktree, and the Canvas feature. The conversation is informal and uses Juarez's own side projects as examples. The main idea is that the app is a zoomed-out, top-down view for deciding what to work on across projects.

## Key Takeaways

- **Three Surfaces, Three Headspaces**: Juarez uses the CLI when laser-focused on one project and not reading code, VS Code when he cares about the code itself (such as API shape), and the Copilot app for working across multiple projects at once.
- **Home View**: The app starts the day with a personal view of what you are working on and pending items such as Dependabot and security tasks, a subset of what GitHub.com shows rather than everything.
- **Quick Chats**: Chats not tied to a project cannot touch your files, useful when you just want an answer. Holland points out you can later attach a Quick chat session to a project, so it stays disconnected until needed.
- **Cross-Project Ideation**: Juarez uses Quick chats to spot shared infrastructure across his Tauri apps, such as a Rust agent harness, and decide to consolidate.
- **No Clone Needed**: Holland's favorite feature is picking a GitHub repo and starting work immediately in a worktree, with no cloning or opening an editor.
- **Canvas**: Agents can create custom interactive UIs instead of only chat. Juarez built a repo explorer for his diagram tool, where clicking an item sends a prompt back to the agent. Holland built a view showing projects by divergence from main.
- **Code Is the Easy Part**: Juarez argues the real work is deciding what to do and when, which is where the top-down view helps.
