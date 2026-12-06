## Short Summary

In this segment of the "Scott and Mark learn to Vibe Check" show, Swyx (Shawn Wang, organizer of the AI Engineer conference) demos AIE Bot, an internal scheduling agent he built to plan a 6,000-person conference. Scott Hanselman and Mark Russinovich question the harness, model choice, cost tradeoffs and how much code was written by hand. The reveal is that the app was entirely vibe coded and never code-reviewed, yet it has deliberate guardrails such as human approval, bounded agent turns and an audit log with rollback. The audience and hosts gave it "Best vibes".

## Key Takeaways

- **Problem and replacement**: A bin-packing style scheduling problem across 10 parallel tracks and four conference days (June 29 to July 2), previously handled by a SaaS vendor (comparable products can cost up to $200,000 a year). He kept the custom front end and then replaced the back end too, scoped only to his team's needs.
- **Agent embedded in every surface**: The same agent works from the web app, Slack and email (for example "add Mark Russinovich to an appropriate track"); it looks people up with web search and Slack context and proposes a change that a human approves, rejects or modifies.
- **Precision through human-in-the-loop**: Because agents can hallucinate and mistakes affect speakers, sponsors and attendees, proposals are minimal and verified, and there is an audit log with rollback, a grid view, a flat list for spreadsheet reconciliation and raw D1 tables.
- **Small model, simple loop**: It uses a mini model for speed and cost with a model selector for upgrades. There is no agent framework; it is a custom while loop with a minimal turn limit, since he considers full unbounded autonomy a bad idea (he admitted even the loop was written by Gemini).
- **Stack**: A Cloudflare app (D1 database) deployed with the Wrangler CLI, including migrations, from GitHub Actions; built in Cursor.
- **Entirely vibe coded**: About a week and a half of back-and-forth, testing and giving feedback without reading the code, while using skills that keep the code maintainable and parallelizable so about five agents can work at once rather than one monster file.
- **Voice belongs to the OS**: He argues adding voice to each app is locally optimal but globally messy; voice should be a single OS-level hotkey with memory, which Hanselman agreed with.
