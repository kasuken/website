## Short Summary

Burke Holland talks with Justin Chen from the VS Code team about the built-in Integrated Browser, which evolved from VS Code's simple browser into a full agent-ready local development environment. Justin demonstrates opening authenticated sites like GitHub and a local Pokemon PR-tracker app directly in VS Code, picking DOM elements to attach screenshots, DOM paths, outer HTML, and CSS to Copilot chat, and inspecting pages with full Chrome DevTools and a new mobile Emulation Toolbar. They also demonstrate toggling "Share with Agent" so Copilot can visually navigate, click, and execute Playwright viewport tests without installing external browser extensions.

## Key Takeaways

- **Zero-install Integrated Browser**: Accessible via `Open Integrated Browser` in the VS Code command palette, it supports authenticated browsing (e.g., `github.com`), locally hosted apps, full Chrome DevTools, and a free built-in workflow with no extra setup.
- **Element-to-Chat context picker**: Selecting an element in the page attaches a screenshot, element metadata, full DOM path, outer HTML, and (optionally) CSS styles directly to chat—saving significant input tokens compared to vague prompts that force agents to `grep` across files.
- **Emulation Toolbar**: A recently added toolbar lets developers test responsive layouts with custom dimensions, DPR, scale, and mobile device presets directly inside VS Code.
- **Native "Share with Agent" control**: Clicking "Share with Agent" highlights the pane with a glowing border and grants Copilot built-in browser driving capabilities (taking screenshots, navigating, clicking UI elements) without needing separate Playwright or browser-agent installations.
- **Built-in Playwright script execution**: Agents can also generate and run Playwright code against the integrated browser to validate pages and capture screenshots across multiple viewports and scales automatically.
