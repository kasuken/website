## Short Summary

In session BRK428 at Microsoft Ignite 2026, Microsoft speakers Lachy Evenson, Jim Perrin, and Carl Abbott explored how open-source infrastructure—anchored by Azure Linux, Kubernetes, and GitHub—enables organizations to build and control their own AI learning loops. The session highlighted the General Availability of Azure Linux 4.0, detailed Microsoft's open-source stack for AI workloads, and addressed industry challenges such as CVE patching velocity in the age of AI.

## Key Takeaways

- Announced and showcased the General Availability of Azure Linux 4.0 and Azure Container Linux, which power hundreds of Microsoft services including Xbox, Minecraft, Azure Kubernetes Service (AKS), and OpenAI/ChatGPT workloads.
- Emphasized Satya Nadella's 'AI learning loop' concept, stressing that organizations must maintain architectural flexibility to transition between proprietary frontier models, specialized models, and open-weight models without losing accumulated context.
- Highlighted open-source and open-weight tooling across the stack, including MIT-licensed Phi-5.4 models, Kaito (Kubernetes AI toolkit operator for one-click open-weight model serving), AI Runway, and Radius for cloud-independent application modeling.
- Explained Azure Linux's rebasing on Fedora, leveraging Fedora's 6-month release cadence for rapid experimentation while feeding enterprise evaluations and operational insights back into the upstream community.
- Detailed Microsoft's extensive open-source engagement, hosting over 60,000 developers on GitHub, maintaining top-three contributor status in the CNCF, and developing Azure Linux entirely in the open at github.com/microsoft/azure-linux.
- Addressed emerging security challenges where AI accelerates vulnerability discovery and exploit chaining, noting that traditional patch schedules (like patch Tuesdays or 30-day windows) are no longer sufficient and demand closer collaboration between vendors and customers.
