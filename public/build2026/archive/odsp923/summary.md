## Short Summary

Jason Beres of Infragistics shows how to build enterprise app UIs faster using Ignite UI components together with the App Builder low-code tool, MCP servers and agent skills. He builds a Blazor CRM app in App Builder, publishes it to GitHub, installs the Ignite UI CLI/theming MCP servers and skills in VS Code, and then has GitHub Copilot add a data grid and recreate a dashboard from a stock image. He also announces the new Infragistics WinUI component suite at Build 2026, with MAUI to follow.

## Key Takeaways

- **WinUI Launch**: Infragistics announced its brand new WinUI component suite at Build 2026 (data grids, data charts, geospatial maps, inputs and a Dashboard Tile for runtime chart/data swapping), mirroring its WPF components, with a MAUI version following shortly.
- **Same Components Across Web Platforms**: Ignite UI offers identical components, APIs and features for Angular, Blazor, React and Web Components, and ships 50 components as open source (MIT).
- **App Builder Low-Code**: A WYSIWYG, AI-assisted builder lets you start from samples (e.g. CRM app), Figma or AI, add grid features such as Excel-style filtering, Outlook-style Group By, pinning and export with clicks, switch themes (e.g. Fluent Light), and publish to GitHub, Azure DevOps or a zip as production-ready Blazor or React code.
- **MCP Servers and Skills Setup**: Running the Ignite UI CLI's AI config adds the Ignite UI CLI and theming MCP servers to VS Code's MCP config; a GitHub skill install of igniteui/igniteui-blazor adds skills (components, grids, theming, generate-from-image) for GitHub Copilot and Claude Code.
- **Prompt-Driven Grid Creation**: A single Copilot prompt added a bound Ignite UI grid to the Tasks page with Outlook Group By, Excel-style filtering, column moving, a multi-row collapsible address header, correct logo rendering and only the Excel export requested (not PDF or CSV).
- **Image to App**: Dropping a dashboard screenshot into chat with the MCP servers and skills produced a close match, with cards, chart, gauge and donut chart, in about two minutes; the speaker argues component frameworks avoid drift, hallucination and heavy token use from generating thousands of lines of unapproved markup.
- **Consistent APIs Across Desktop and Web**: Charts such as XamCategoryChart share capabilities and property settings across WPF, WinUI, Angular, React and Blazor, and GitHub Copilot chat can be used to customize the WinUI experience.
