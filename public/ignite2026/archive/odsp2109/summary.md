## Short Summary

This Microsoft Ignite 2026 session demonstrates how Nerdio Manager simplifies Azure Virtual Desktop (AVD) hybrid management on VMware vSphere infrastructure. Michael Barnett showcases an end-to-end workflow where administrators can link vCenter, configure hybrid client apps, and automatically deploy, resize, and provision AVD session hosts on-premises. The session highlights how Nerdio streamlines multi-step processes—including VM cloning, Azure Arc onboarding, Active Directory domain join, and AVD agent installation—into a unified, parallelized single-click experience.

## Key Takeaways

- Nerdio Manager connects directly to vCenter via a service account and leverages existing VM templates, resource pools, and folders for hybrid AVD deployments.
- The setup process includes configuring a Hybrid Client App service principal to onboard on-premises virtual machines to Azure as Arc-enabled machines.
- Administrators can deploy both single-session personal desktops with automatic assignment and multi-session pools, using Quick Assign to immediately map users or groups.
- Nerdio Manager allows resizing cloned VMs dynamically during deployment (e.g., scaling down a template with six vCPUs to two vCPUs for a specific host pool).
- Deployment automates a complex sequence into parallel tasks: cloning the VM, registering with Azure Arc, installing configuration and AVD extensions, and registering with the host pool.
- Custom attributes are automatically written to the VMs in vCenter (such as the host pool ID), allowing administrators to easily track which VMs Nerdio Manager is managing.
- End users can seamlessly connect to their modernized on-premises Windows 11 desktops through the Windows app via Azure Virtual Desktop.
