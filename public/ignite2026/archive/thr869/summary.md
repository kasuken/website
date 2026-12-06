## Short Summary

Microsoft Ignite 2026 session THR869 explores how GitHub Copilot agents can bridge the gap between browser prototypes and native mobile development. The presenters demonstrated how AI agents can interact with running iOS and Android mobile apps in real time using local Model Context Protocol (MCP) servers, mobile canvases, on-demand agent skills, and in-app dev toolchains. These capabilities enable automated testing, UI inspection, accessibility verification, and complete mobile development loops.

## Key Takeaways

- Mobile Canvas Extension for VS Code: Gives GitHub Copilot and other agent frameworks the ability to see and interact with running iOS simulators and Android emulators in real time using local MCP servers without requiring code modifications.
- Framework-Specific Agent Skills: Standardized skill packages (such as .NET MAUI skills for theming, accessibility, and UI patterns, or Swift/SwiftUI guidance from developers like Two Straws) are loaded by agents on demand to enforce best practices without bloating system prompts.
- .NET MAUI AI Toolchain & DevFlow: Integrates the MAUI CLI (`Maui AI`), in-app MCP servers termed DevFlow, and an in-app visual inspector to let agents query control trees, inspect app state, and drive UI interactions programmatically.
- Visual Inspector and Test Replay: Provides a visual tree interface where developers can inspect UI elements, check local app databases, logs, and preferences, record UI tests, and replay them on emulators.
- Maui Sherpa Utility: Simplifies tedious mobile development overhead by managing emulators, simulators, SDKs, provisioning profiles, and GitHub Actions deployments.
- Multi-Platform Ecosystem Support: Demonstrates support across diverse tech stacks including Swift/SwiftUI apps, .NET MAUI apps, AlohaKit, and Windows App CLI for WinUI 3 scaffolding and execution.
