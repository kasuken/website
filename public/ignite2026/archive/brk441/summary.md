## Short Summary

This session from Microsoft Ignite 2026 details the evolution of Azure Maia, Microsoft's custom silicon and systems platform purpose-built for AI inference at scale. Presenters Andrew Wall and Vikram Vemlapalli explore the architectural principles, hardware design, and software stack behind the newly announced Maya 300 accelerator. They demonstrate how full-stack co-design across silicon, networking, cooling, and software breaks physical constraints to deliver unprecedented token throughput, efficiency, and performance per watt for enterprise AI workloads.

## Key Takeaways

- Maya 300 Multi-Chiplet Architecture: Maya 300 transitions to a multi-chiplet design incorporating memory interface dies to solve the shoreline problem, delivering 18 terabytes per second of HBM bandwidth across 8 stacks of HBM within a 950-watt power envelope.
- High-Density Rack & Pod Design: A single Maya 300 rack houses 96 accelerators (up from 48 in Maya 200) across 24 accelerator trays in a 1:4 CPU-to-GPU architecture, operating under a total rack power envelope of less than 200 kilowatts.
- Unified Scale-Up Fabric & Cluster Scale: The backend network features a unified scale-up fabric that collapses traditional scale-up and scale-out networks, enabling clustering of up to 12,000 Maya 300 chips to support massive 10-to-30 trillion parameter models.
- Mount Atlas Cooling Innovation: Maya 300 leverages Microsoft's third-generation liquid-to-air heat exchange unit, Mount Atlas, which delivers 10x the cooling performance of the first generation and enables deployment across both liquid-cooled and legacy air-cooled data centers.
- Parallel Bring-Up Methodology: Using software emulation, RTL emulation with FPGAs, and high-fidelity pre-silicon platforms, Microsoft validates roughly 70% of system functionality before silicon arrives, enabling the first rack power-on within weeks of receiving silicon.
- Comprehensive Maya Software Stack & SDK: The software ecosystem includes the Maya inference stack and Maya SDK, supporting PyTorch, kernel libraries, a compiler, and the direct hardware-access Maya NPL programming language—all with reverse compatibility from Maya 200.
- Production Performance & Future Uplifts: Maya 200 currently powers first-party services (such as M365 and GitHub Copilot) delivering 40–70% more tokens per megawatt, while Maya 300 projects a 7x rack-scale token throughput uplift and 40% higher tokens per megawatt by 2027.
