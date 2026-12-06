## Short Summary

Session BRK560 at Microsoft Ignite 2026 explores how hybrid intelligence bridges local edge hardware and cloud compute to power efficient, secure enterprise AI agents. Mark Linton, Kurt from Microsoft, and Will from Insight discuss how Windows AI PCs—ranging from standard Copilot+ PCs to high-end Builder PCs and desk-side supercomputers—reduce cloud token costs and maintain data sovereignty. Live demonstrations featured local GitHub Copilot Fusion routing for development tasks and a HIPAA-compliant medical practice application (Zava Dental) utilizing Microsoft Execution Containers (MXC).

## Key Takeaways

- **Hybrid Intelligence & Token Cost Reduction**: By routing routine and continuous agentic workloads to local edge hardware via intelligent routing and GitHub Copilot Fusion, enterprises can achieve up to 66% less cloud token spend and significantly lower 5-year TCO.
- **Microsoft Execution Containers (MXC)**: MXC provides a spectrum of runtime security containers enforced by Windows and managed via Microsoft Intune, giving IT administrators fine-grained control over agent file system access, network permissions, and data containment.
- **Optimized Local Models via Quantization**: Through 3-bit quantization, large models such as the 138-billion parameter MAI Code Flash can run locally on 53GB of memory while retaining competitive benchmark accuracy (70.8% on SWE-bench verified).
- **Agentic Hardware Portfolio**: Microsoft and its ecosystem partners offer scalable device tiers mapped to model capabilities—from 16GB Copilot+ PCs (supporting ~7B parameter models) up to 128GB "Builder PCs" (like the Surface Laptop Ultra with NVIDIA RTX Spark and AMD Ryzen AI Max+) and desk-side DGX supercomputers supporting trillion-parameter models.
- **Windows ML Abstraction**: Windows ML standardizes AI execution across diverse hardware architectures (functioning like DirectX for gaming), enabling developers to build an agent once and deploy it seamlessly across local PCs, Windows Server 2028, and Azure.
- **Real-World Enterprise Adoption (Insight)**: Enterprise customer Insight highlighted internal deployment of Surface Ultra devices and local inference for knowledge workers and cybersecurity teams, enabling sensitive tasks to execute securely within corporate boundaries.
