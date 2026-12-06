## Short Summary

Microsoft Ignite 2026 session BRK395 covers the general availability of WSL Containers, enabling developers to run Linux containers natively on Windows as a first-class feature. Presenters Pooja Trivedi and Craig Lowen demonstrated container lifecycle management through the wslc CLI and WSLC SDK.dll API, hardware passthrough for NVIDIA GPUs and Intel NPUs, enterprise governance and security via Microsoft Intune and Microsoft Defender for Endpoint, and integrations with .NET Aspire and Azure Kubernetes Service (AKS).

## Key Takeaways

- WSL Containers are generally available as a built-in feature of the Windows Subsystem for Linux (WSL) with no extra licenses required, offering a wslc CLI and a C# API via WSLC SDK.dll.
- WSL containers support native hardware passthrough for NVIDIA GPUs (used for CUDA rendering and ray tracing) and Intel NPUs (used for local AI model generation).
- IT administrators can enforce corporate governance using Microsoft Intune policies to enable/disable the feature and configure container registry allow lists (e.g., restricting pulls to registry.kates.io).
- Microsoft Defender for Endpoint (MDE) Plan 2 provides threat detection and advanced hunting by running an eBPF-based MDE sensor inside the Linux utility VM and a host-side WSL plugin.
- .NET Aspire adopts WSL Containers as its default Linux container tooling (powering Postgres and Redis components), and Azure Kubernetes Service (AKS) enables local Kubernetes clusters powered by WSL2.
- The underlying architecture isolates each Windows application in a lightweight utility Linux VM communicating via HV sockets, utilizing VirtIOFS for file sharing (2-3x faster than Plan 9) and isolated VHD storage.
- Enterprise customers such as Wells Fargo, Intel, Crones, ModTech, Bulk Graphics, and Moonray are utilizing WSL Containers, with upcoming roadmap features including Docker Compose support (wslc compose) and USB passthrough.
