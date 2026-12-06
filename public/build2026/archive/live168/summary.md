## Short Summary

Tyler Leonhardt from the VS Code team shows Burke Holland how the Claude agent integration works in VS Code. It uses Anthropic's Agent SDK, the harness behind Claude Code, but is billed through a GitHub Copilot subscription. He demos it by building a festival website, running it in the Agents window, accessing a session remotely from vscode.dev/agents, and delegating to Claude as a cloud agent that opens a PR. The point is freedom to choose a harness without managing multiple subscriptions.

## Key Takeaways

- **How It Works**: VS Code uses Anthropic's Agent SDK, which wraps Claude Code, backed by your Copilot subscription. You can pick Claude instead of local or Copilot CLI, alongside Codex.
- **One Subscription**: Enterprises exploring different harnesses do not have to change billing when switching. Customizations from Claude Code also work in this setup.
- **Agents Window**: Claude also works in the Agents window. Leonhardt demoed it adding confetti to his improv festival website, built from a flyer PDF.
- **Agent Host Protocol**: His team is working on a protocol for communication between agents and clients. An agent host runs on a machine and clients connect to start sessions, supporting more harnesses such as Pi.
- **Remote Sessions**: A button enables remote sessions, so a session running on your local machine can be opened at vscode.dev/agents after signing in, including from a phone.
- **Claude as Cloud Agent**: In Settings, Cloud Agents, you can enable Claude and Codex coding agents, then delegate by choosing Cloud and Claude. The agent works in the cloud and opens a pull request.
- **Harness Defined**: Holland describes a harness as the agent loop and prompts in code that call tools, with Copilot, Claude Code, Codex and the open-source Pi as examples.
