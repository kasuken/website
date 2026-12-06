## Short Summary

Microsoft Ignite 2026 session THR899 demonstrated how Microsoft Foundry and Azure Local enable intelligent physical systems and robotics at the edge. The session showcased an open-source vision language action (VLA) model (Pi 0.5 by Physical Intelligence) running locally via Foundry Local on an NVIDIA Jetson platform to automate flexible assembly tasks for manufacturer Danfoss. Additionally, Microsoft announced Azure Local support on NVIDIA Jetson devices, providing cloud-scale edge management, zero-touch provisioning, and robust security.

## Key Takeaways

- Physical AI architectures leverage vision language action (VLA) models (such as Physical Intelligence's open-source Pi 0.5) to translate plain language instructions into precise joint position movements step-by-step.
- Standard industrial hardware, including Universal Robots UR7 cobots, Intel RealSense cameras (D410 and D435), and NVIDIA Jetson Thor/Orin edge developer kits, forms the robust foundation for edge physical AI.
- Microsoft Foundry provides a trusted catalog with access to over 11,000 models—including physical intelligence models in private preview—to fine-tune model weights specific to a robot's physical embodiment via teleoperation or simulation training.
- Foundry Local is packaged as a Linux container running inference server software directly on local edge hardware, eliminating runtime cloud dependencies for deterministic latency and reliability.
- Azure Local announced support on NVIDIA Jetson devices at Ignite 2026, extending Azure Arc-enabled infrastructure and cloud management capabilities to ARM64 edge machines.
- Zero-touch provisioning and an image-based AB swap update model enable reliable, remote OS deployments and updates across hundreds or thousands of edge locations without on-site intervention.
- Short-lived local accounts with secure just-in-time access via Microsoft Entra ID and Privileged Identity Management (PIM) eliminate shared or hardcoded passwords for edge devices while providing complete audit trails.
