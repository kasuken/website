## Short Summary

Meta's Evgeni presented Muse Code at Microsoft Ignite 2026, demonstrating its capabilities as a token-efficient AI coding agent on Windows. The session covered CLI workflows (such as migrating a Node.js SVG library to Rust with parallel sub-agents), headless mode integrations into GitHub and Azure pipelines for automated bug fixing, security reviews, and performance monitoring, as well as the new Muse Session Protocol (MSP) and Agent Session Protocol (ACP) for building custom interfaces and editor integrations.

## Key Takeaways

- Muse Code's CLI harness uses parallel sub-agents and communication channels to handle complex tasks like migrating SVGO to Rust, achieving a 2.2x speed improvement while consuming 71 million tokens ($31).
- Lifecycle hooks (over 15 available) allow fine-grained control over harness execution, such as creating a guard hook to prevent models from reading/writing sensitive environment variables.
- Sessions can automatically generate optimized skills by analyzing session logs and tool calls to reduce token consumption.
- Headless mode (`muse exec` command) integrates AI agents into GitHub Actions and Azure Pipelines, allowing automated handling of issue fixes, PR security reviews, and Lighthouse accessibility/SEO checks.
- The Muse Session Protocol (MSP) provides an event-driven SDK (starting with initialize and handling transcript/agent events) that developers can use to build custom desktop applications and user interfaces.
- Muse Code supports 3D asset generation and refinement workflows using Blender (e.g., Blender 5.2) with iterative loops between builder and critic agents to self-correct and replicate images.
- Agent Session Protocol (ACP) mode enables out-of-the-box integration into existing code editors and custom harnesses.
