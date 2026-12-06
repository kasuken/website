## Short Summary

Sparsh Kesari, Developer Relations Manager at TestMu AI, argues that agents can now write, run and patch code but cannot yet be trusted to test it, so a deterministic validation layer is needed between development and shipping. He introduces TestMu AI's new Kane CLI, a command-line tool that lets humans or coding agents describe test objectives in natural language and have them run in a local browser. Live demos show a checkout-and-copy-order-ID workflow and use from within Claude, ending with a generated Playwright script and a shareable proof link.

## Key Takeaways

- **The Trust Gap**: Agents generate code in seconds, but the hard question is how fast it is validated and whether "everything passed" can be relied on; the proposed fix is a deterministic validation layer rather than a smarter model.
- **Intent-Based Testing**: Kane CLI takes natural-language objectives with no brittle scripts, locators or selectors, stays on task through complex journeys, automatically discovers bugs, and uses vision-based waiting instead of arbitrary time waits.
- **Generated Artifacts**: It generates Playwright code for each test, keeps cases in a markdown (test.md) framework that can be replayed or run from CI/CD, and auto-heals tests when the UI changes.
- **Evidence and Agent-Native Output**: Each run produces video logs, traces and a shareable link, and emits structured NDJSON that agents can understand.
- **Three Ways to Use It**: Install the npm module and run it from the command line (interactive mode), import it via the SDK in CI pipelines or custom agents, or point an agent (Claude Code, Codex, Gemini, Copilot) at its agent.md file so it knows how to use the tool; agents run it in headless mode.
- **Demo Workflow**: In interactive mode, Kane split one objective into two tasks: complete a checkout (generating card test data), extract the order ID, then open google.com and paste it. It passed, saved the session, downloaded a Playwright script and produced a replayable shareable log.
- **Cloud Validation Option**: Besides local browser testing, features can be validated in the cloud across different browsers, devices and environments.
