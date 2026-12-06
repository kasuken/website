## Short Summary

This session from Microsoft Ignite 2026 explores how enterprises can manage and govern the exponential growth of AI agents on Windows using Windows as a trusted execution layer. Speakers from Microsoft and HP discussed enterprise risks and demonstrated new management primitives like Microsoft Execution Containers (MXC), Microsoft Intune agent containment policies, software compliance policies, and cross-platform integrations across Entra, Defender, and Purview.

## Key Takeaways

- Exponential Agent Growth: Gartner predicts enterprise agents will surge from under 15 today to over 150,000 by 2030, necessitating OS-level boundaries since self-policing and manual oversight are insufficient for fast-moving agents.
- Microsoft Execution Containers (MXC): MXC provides OS-level process isolation and containment for ready agents, allowing IT admins to set strict system location access ceilings (deny, read-only, read-write) while allowing users to further scope down permissions.
- Intune Agent Containment Policies: In private preview, Intune introduces device configuration policies for agent containment, enabling administrators to target specific agents (like GitHub Copilot CLI) and control file system access and network toggles.
- Software Compliance & Unwanted Agent Blocking: Intune software compliance policies discover unauthorized local agents via MSI product codes or package full names (PFNs), automatically marking devices non-compliant and triggering Conditional Access blocks until removed.
- New Conditional Access Policies: Introduced two specialized CA policies: requiring human users to access cloud agents from managed/compliant devices, and requiring computer-using agents (running on Windows 365 cloud PCs) to access resources from managed and compliant cloud environments.
- Microsoft Digital Deployment Playbook: Microsoft Digital (MSD) successfully piloted sandboxed GitHub Copilot CLI using a staged rollout across internal rings (preparation, targeting/deployment, validation) backed by extensive two-way communication and opt-out protocols.
- Comprehensive Multi-Layered Ecosystem: The broader security and governance architecture spans Agent 365, Entra (dynamic conditional access, dynamic permissions, agent ID), Defender (real-time protection against prompt injection, XDR tracing), and Purview (preventing sensitive data exfiltration).
