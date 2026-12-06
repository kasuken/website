## Short Summary

Session BRK394 at Microsoft Ignite 2026 highlights Microsoft's ongoing commitment to WinUI as the premier native framework for Windows app development, supercharged by new agent-ready workflows. The presenters demonstrated how tools like WinApp CLI, Visual Studio Code extensions, and specialized platform skills enable developers and non-technical users alike to rapidly scaffold, profile, debug, test, and package enterprise-grade applications. Additionally, major platform updates—such as open-sourcing the XAML compiler, performance tuning, and experimental controls like TableView and InkCanvas—were announced to modernize the developer experience.

## Key Takeaways

- WinUI is reaffirmed as the long-term native framework choice for Windows apps, backed by first-party adoption in Windows experiences (like widgets and the run experience) and enterprise partners (such as Apple Music, Apple TV, iCloud for Windows, and Samsung).
- WinApp CLI provides a comprehensive command-line interface for creating, building, running, inspecting, testing, profiling, packaging, and signing WinApp projects, allowing AI agents to fully drive the development inner loop.
- Agent grounding is supported through dedicated repository skills and plugins (such as WinApp performance profiling, WinUI DevTools, find UI controls, and find API search), reducing agent hallucinations and improving task accuracy from 37% to 90%.
- WinUI DevTools and comment tools allow developers and agents to inspect visual trees, test layouts in light/dark modes, and leave persistent inline feedback directly in a local .winapp folder.
- WinApp UI testing supports automated script-based UI verification with evidence collection (screenshots and video coverage) and sandbox execution, eliminating manual clicking and ensuring deterministic test coverage.
- New experimental controls and platform enhancements were introduced, including TableView (supporting grouping, sorting, column resizing, and inline editing), InkCanvas, chart controls, windowing API improvements, and C# Model-View-Update (Reactor) and Rust language support experiments.
- Partners like Replit demonstrated how non-technical users can leverage local WinUI agentic skills, MXC security permissions, and dataset processing (e.g., crunching CSV reports into an interactive 'North Star' Windows app) in about 15 minutes.
