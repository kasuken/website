## Short Summary

Sameer Nori (Arm), Gova Babu (Microsoft Arm product team) and Pranay Bakre cover the Arm and Microsoft partnership, the Cobalt 200 VMs announced in the keynote (in preview), and a demo of an agentic shopping application on an AKS cluster mixing Cobalt 100 and Cobalt 200 nodes. The demo keeps LLM inference on CPU inside the cluster so data never leaves it. The session closes with labs and the Arm Cloud Migration program. Note that the transcript is partly garbled by audio and captioning issues, so details of the demo are limited.

## Key Takeaways

- **Arm Ecosystem**: Arm cited about 350 billion chips shipped over 30 years, about 22 million developers, an ecosystem built over roughly 15 years, and 95% of CNCF projects supporting Arm.
- **Cobalt 100 Track Record**: Launched in 2024, Cobalt 100 delivered better price performance (about 50% versus the prior generation, per Arm), and first-party users include Microsoft Teams running on Cobalt 100 and Defender using it as the default processor.
- **Cobalt 200**: Announced in the keynote and in preview in eight regions with more at GA, it is a Microsoft in-house processor built on 3 nm technology on the latest Arm architecture. Per-core VM performance is at least 50% better than the previous generation, and the VMs come with Azure Boost support.
- **VM Families**: Beyond general purpose (D, DP) and E-series, Cobalt 200 adds a memory-optimized option with about 16 GB per core and storage-dense local-disk VMs aimed at agentic AI and cloud-native workloads.
- **Agentic Fit**: Cobalt 200 is positioned for cloud-native agent patterns such as sandbox creation, request loops and packing many sandboxed agents onto a VM, with benchmarks (SPECrate and Microsoft workloads) showing gains per vCPU.
- **AKS Demo Architecture**: A polyglot microservices shopping cart ran on Cobalt 100 nodes, while an orchestrated family of agents (shopping, budgeting and similar) with CPU LLM inference ran on Cobalt 200 nodes. The speakers said they used a small Phi-family model with ONNX Runtime GenAI, all inside the cluster with no third-party LLM.
- **Demo Behavior**: A chat interface handled budget-constrained shopping requests (for example under $2,000), routing to a shopping agent and a budgeting agent and carrying context across turns by using a KV cache.
- **Next Steps**: Labs were offered the following day, and the Arm Cloud Migration program provides migration resources and engineering expertise for moving to Arm64.
