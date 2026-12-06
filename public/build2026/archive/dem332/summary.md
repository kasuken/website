## Short Summary

Umang Sehgal (Teams platform PM) and Aamir Jawaid (Teams SDK engineer) take an existing web-based project management agent and bring it into Microsoft Teams live. They use the new Teams CLI, the Teams dev agent skill and GitHub Copilot in YOLO mode, ending with an install link and the agent working in one-on-one and group chats. They then show, via a pre-recorded video, how Agent 365 gives the agent its own identity, email and presence across M365 so it behaves as a true teammate. The takeaway is that getting an agent into Teams is now a short, mostly automated path.

## Key Takeaways

- **Teams SDK Consolidation**: The Teams SDK consolidates last year's Teams AI library (TypeScript and C#) and related tools into one developer experience. Partners such as Cursor, Linear, Perplexity, Datadog and Atlassian are building on it to reach Teams' 320 million daily active users.
- **Three Pillars**: Bring any agent from any stack (Foundry, Vercel, CrewAI, Replit and others), frictionless scaffolding, and making the agent a teammate with its own identity.
- **Teams CLI Registration**: `teams app create` creates the Entra application, bot and secrets, glues them together and returns an installation link. The demo supplied a name, skipped the messaging endpoint, and stored credentials in the .env file.
- **Agent-First CLI Design**: The CLI is interactive for humans (arrow-key menus to update app info, download the package, manage secrets and permissions). For agents it uses progressive disclosure, where `teams -h` shows top-level commands and subcommand help appears only as needed, keeping context small. A `--json` flag returns structured output for scripting.
- **Teams Dev Agent Skill with Copilot**: Copilot, scaffolded with the Teams dev agent skill (which can call the CLI and read Teams docs), was prompted to "integrate this application into Microsoft Teams" and return the install link. It edited the app, started an endpoint and produced the link, and the same agent then ran in Teams and in a group chat.
- **Group Chat Features Previewed**: Emoji reactions, targeted (private) messages and slash commands, quoted replies, suggested actions, markdown support and source citations. A dedicated group UX session was scheduled for the following day at 11:50.
- **Agent 365 Teammate Identity**: Using the built agent as a blueprint, the video created a "mobile redesign" project manager with its own alias and email. It could be messaged one-on-one, added to group chats and meetings, and sent email from its own account, shown as an AI agent in Outlook. IT gets visibility, observability, permissions and control.
- **Resources**: The Teams SDK is at aka.ms/teams-sdk, alongside the new CLI and skills.
