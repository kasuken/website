## Short Summary

Christine Flora, a Power Platform MVP, shows how the new Power Apps MCP (in preview) exposes a model-driven app's Dataverse data to Microsoft 365 Copilot through a declarative agent. Using an equipment maintenance app, she demonstrates live, interactive data in Copilot, builds a custom timeline tool in the maker portal with Claude Code and Fluent UI, and packages and uploads the agent to the Teams app catalog. She finishes with prerequisites and answers to audience questions.

## Key Takeaways

- **Problem and Solution**: Plain M365 Copilot only sees SharePoint, OneDrive and similar content, not the data in a Power App. Enabling the app for Copilot creates an MCP server and a declarative agent that users can @mention to see live app data inside Copilot, Word, Outlook and Excel.
- **Live, Interactive Results**: Results from "show work orders" are a live view of the data that can be sorted and selected, drilled into, and opened straight in the app, with no static copies.
- **Built-in and Custom Tools**: Built-in tools provide basic CRUD operations (create, edit, view data). Custom tools allow richer UI, and the demo showed an equipment work order status tool with KPI cards and a work order timeline with week, month and quarter granularity and hover details.
- **Enabling the MCP**: In the preview maker portal, open the app's settings, then Upcoming, turn on the Copilot control and enable the app for Copilot, then save. A new navigation icon lists the tools.
- **Creating a Custom Tool**: Name it, choose a model, write instructions (a prompt assistant helps), add Dataverse fields to show (for example requester and priority from the maintenance work order table), optionally add filters, and test, which produces a JSON file.
- **Generating the UI**: In VS Code with the Power Platform plugin and skills, Claude Code (GitHub Copilot Pro also works) takes the description and JSON and generates Fluent UI code in about five minutes. A preview lets you iterate, and the code is pasted back into the tool, saved and published.
- **Deploying to M365**: Download the app package and upload it as a declarative agent through Teams manage apps to the app catalog. This needs upload and publish permissions or global admin approval.
- **Prerequisites and Limits**: Power Apps and Copilot licenses for both developer and users, data permissions, a customizer or admin role, preview maker portal, VS Code with Node.js and Power Platform tools, and Claude Code Pro or GitHub Copilot Pro. Currently only model-driven apps are supported, and government cloud will follow the normal cadence. Triggers such as cloud flows fire as if the record were edited in the app.
