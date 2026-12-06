## Short Summary

Microsoft Ignite 2026 session BRK419 highlights the accelerating migration from VMware to Windows Server Hyper-V, emphasizing cost efficiency and operational simplicity. Presenters showcased upcoming Windows Server 2028 capabilities—such as trusted VM launch and hardened Server Core—alongside the general availability of Windows Admin Center Virtualization Mode (vMode). WAC vMode provides a free, appliance-based management plane enabling rapid cluster deployment, Network ATC networking, Azure Arc hot patching, Hyper-V Replica monitoring, partner storage plugins, and seamless VMware-to-Hyper-V VM conversion.

## Key Takeaways

- General Availability of Windows Admin Center vMode: Released at Ignite 2026, vMode is a free, appliance-based management tool backed by PostgreSQL designed for scale (up to 1,000 hosts and 25,000 VMs) that installs in under 5 minutes without SCVMM.
- Windows Server 2028 Advancements: Introduces trusted VM launch (enabling secure boot and virtual TPM live migration/replication without a Host Guardian Service), hardened Server Core locked down by default via industry baselines, re-addable GUI support, and Hyper-V VM Load Balancing V2.
- Intent-Based Networking via Network ATC: vMode simplifies cluster networking by configuring compute, management, and storage intents on dedicated NICs with automatic health remediation.
- Free Hot Patching via Azure Arc: Onboarding physical hosts to Azure Arc through vMode enables free hot patching, reducing required server reboots from roughly 12 times a year to 4.
- Centralized Replication Monitor: vMode includes a dedicated Replication Monitor for Hyper-V Replica, offering holistic visibility into critical health errors, RPO sync trends, replication load, and recovery tests.
- Partner Storage Integration Plugins: Features native extensions built by storage vendors like NetApp (file storage management, QoS, resizing) and Hitachi Vantara (SAN snapshots, performance metrics, provisioning).
- Non-Disruptive VMware-to-Hyper-V Migration: The built-in VM conversion tool uses PowerCLI to perform a read-only initial sync from vCenter, followed by a final delta sync after powering off the source VM, ensuring zero alteration to original VMware workloads.
