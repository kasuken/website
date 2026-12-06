## Short Summary

Burke Holland interviews Patrick Nikoletich from the GitHub Copilot CLI/SDK team on the general availability (v1.0 stable) of the GitHub Copilot SDK, which exposes the Copilot CLI agentic runtime as an embeddable client across six languages. Patrick explains how internal teams at Microsoft, LinkedIn, Xbox, Office/Excel, Cowork, and Copilot Studio use the shared harness and shares an upcoming Rust runtime rewrite targeting sub-10 MB memory usage. He then demonstrates "Whim," a hotkey-triggered, canvas-based personal PM assistant built with the SDK that spawns cloud, local, and sandboxed agents directly from writing documents.

## Key Takeaways

- **Copilot SDK 1.0 GA**: Announced as generally available after a January technical preview, providing a thin client over the Copilot CLI server across six languages—the original four plus newly added Rust and Java.
- **Rust runtime rewrite**: While the current Node-based CLI server uses roughly 100–120 MB of RAM, the team is rewriting the SDK runtime in Rust (already demonstrated in a working POC) to shrink footprint below 10 MB and support native platforms.
- **Broad internal and product adoption**: The same agentic harness powers Copilot CLI, the GitHub Copilot app, and internal integrations across Office/Excel, Cowork, Copilot Studio, LinkedIn, and Xbox.
- **"Whim" canvas-based assistant demo**: Patrick shows his personal PM tool where a writing canvas lets him tag agent personas (`editor`, development agents, ephemeral cloud workers, and local sandboxes) directly inline to triage Copilot SDK GitHub issues, open PRs, and write outputs back onto the canvas.
- **Cloud and local sandboxes in preview**: Ephemeral cloud sandboxes (for infinite background workers and mobile remote handoff) and secure local MXC sandboxes are available in preview inside the SDK.
- **Multi-model workflow preference**: Both Patrick and Burke report shifting primarily to GPT-5.5 for implementation and verification/reviews while still leveraging Claude Opus for creative thinking and code generation, often pairing one model to implement and another to verify.
