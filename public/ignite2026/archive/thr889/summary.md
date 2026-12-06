## Short Summary

This Microsoft Ignite 2026 session explores the Windows platform's evolution to support autonomous AI agents through hybrid intelligence and robust agent governance. Speaker Sam demonstrates how Windows balances local hardware acceleration on NVIDIA RTX Spark Surface devices using Windows ML with cloud reasoning via features like GitHub Copilot's Fusion. Additionally, the presentation showcases Microsoft Execution Containers (MXC) and isolated agent user sessions across partner applications like Perplexity, Hermes, and OpenClaw to enforce secure containment, identity attribution, and enterprise management.

## Key Takeaways

- Hybrid Intelligence & Copilot Fusion: GitHub Copilot on Windows combines cloud-scale reasoning with local model inference (such as Flint NVFP4 running via Windows ML on NVIDIA RTX Spark Surface hardware), lowering cloud token costs and keeping sensitive data private.
- Microsoft Execution Containers (MXC): MXC provides OS-enforced platform boundaries that restrict agent file access and execution behavior, ensuring that coding and assistant agents cannot reach sensitive directories without explicit sandbox configuration.
- Dedicated Agent User Sessions: Long-running autonomous agents like OpenClaw operate in entirely separate Windows agent user sessions distinct from the human user's session and processes, isolating them like running on a separate device.
- Enterprise-Grade Governance Integration: Windows connects agent identities and activities directly to existing enterprise management tools, enabling policy enforcement via Microsoft Intune, authentication through Microsoft Entra, and oversight via Agent 365, Defender, and Purview.
- Dynamic Sandbox Adjustments: Partner applications like Perplexity and Hermes demonstrate live sandbox modifications where users can explicitly grant or deny folder access (e.g., allowing Desktop access while blocking Downloads).
- GPU Hardware Offloading: Task Manager demonstrations highlighted local model inferencing offloading intensive workloads to dedicated GPU memory (allocating up to 42GB), with runtime controls to start and stop local model providers dynamically.
