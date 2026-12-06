## Short Summary

Lily Du and Umang Sehgal show how the Teams SDK lets agents behave well in group chats and channels, organized around three pillars: manners, privacy and polish. They announce emoji reactions, quoted replies, threaded replies, targeted (private) messages with slash commands, adaptive cards and markdown support, and demo them with an incident-response agent called NSYS handling an unreachable site. The session ends with a recap and a call to try the new Teams SDK and CLI.

## Key Takeaways

- **Why Group Chats Differ**: Long-form text that works in one-on-one chat becomes spam in groups. The three pillars are manners (social norms), privacy (trust) and polish (scannable, structured, interactive output).
- **Manners Announcements**: Emoji reactions let agents acknowledge messages or signal a long-running task. Quoted replies let the agent pin the exact message it is answering. Threaded replies keep answers where the conversation is happening and the channel clean.
- **Incident Demo Start**: The NSYS agent reacted to the "site is unreachable" message with an eyes emoji and began its investigation in a thread, and information shared by teammates in the thread became context for the agent.
- **Privacy: Targeted Messages**: Agents can now send a message visible only to one person in a group chat, and users can privately message the agent back using slash commands such as `/agent` (shown as `/nsys agent`). In the demo the agent privately told the author that a feature flag rollout was suspiciously close to the outage, and the user could then post a public status.
- **Polish: Adaptive Cards**: Cards embed real calls to action (for example a PR title, author, comment and approve button) so users never leave Teams. In the demo a rollback approval card made approvals formal, trackable and unambiguous compared to competing text replies.
- **Polish: Markdown Support**: Native markdown in Teams messages is now first class, supporting tables, code blocks and bolded values that agents (and LLMs) naturally produce.
- **Demo Outcome**: The agent correlated the incident with the checkout Edge Cache V2 flag at 42% of North America traffic, asked for approval via a quoted reply plus adaptive card, rolled it back, and reported recovery in markdown.
- **Existing Capabilities and Next Steps**: Source citations, adaptive cards, response streaming, feedback buttons, AI sensitivity labels and suggested actions remain available. Try the Teams SDK at aka.ms/teams-sdk and the Teams CLI and skills from the earlier session.
