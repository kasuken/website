## Short Summary

Sam Basu, developer advocate at Uno Platform, gives a demo-driven tour of building cross-platform .NET apps from a single C# and XAML codebase with Uno Platform and Uno Platform Studio. He creates a project in Visual Studio, uses Hot Design and Hot Reload in VS Code on the Uno Chefs sample, and then has AI agents such as GitHub Copilot build and test a sales dashboard using Uno's two MCP servers. The message is that grounding AI in docs and letting it see and drive the running app gives more confident results; he also teases a Build theater session with partner Kahua.

## Key Takeaways

- **One Codebase, Many Targets**: Uno Platform is an open-source stack that runs a shared C# and XAML codebase on iOS, Android, WebAssembly, Windows, macOS, Linux and embedded, from any OS and IDE (Visual Studio or VS Code); the `uno-check` tool installs required dependencies and SDKs.
- **Project Wizard**: The Visual Studio extension's new-app wizard lets you choose runtime, target platforms, presentation layer, markup, theme, extensions, features and even CI/CD pipelines, and the platforms are just folders for platform-specific code.
- **Hot Design**: A runtime visual designer that works while the app runs, with canvas, toolbox, visual tree and a custom AI agent. In the demo, changing a protein brush to aqua on the Uno Chefs nutrition page persisted after restart, with Hot Reload keeping IDE, running app and designer in sync, and an Interactive Mode for navigating deep into the app.
- **Uno MCP**: Gives the AI agent the latest Uno docs (search, fetch multiple pages, summarize, initialize with best practices); in the demo an agent fetched three pages to explain MVVM versus MVUX patterns without leaving the IDE.
- **Uno App MCP**: Described as "Playwright for cross-platform .NET apps", giving agents "eyes and hands" to take screenshots, click, read the visual tree, paste text and press keys; an agent launched the dashboard app and correctly reported a total lead count of 2847.
- **Agent Agnostic**: The same MCP servers (configured via mcp.json) work with GitHub Copilot in Visual Studio, VS Code and the terminal, as well as Claude Code, Codex, Gemini and Cursor; design input can come from screenshots or Figma and Pencil via their MCPs.
- **AI Gallery and Customers**: Uno's AI gallery shows apps like a Matrix digital rain and a Winamp classic player; Kahua is cited as an enterprise customer using Uno's AI and design tools, and the speaker teases a possible big announcement in the Build theater session.
