## Short Summary

In session THR893 at Microsoft Ignite 2026, PM Lead Stefan Georgiev introduced 'DirectStream,' the newly branded cloud-native streaming platform powering Windows 365 and Azure Virtual Desktop (AVD). The session detailed major architectural and protocol advancements—including DirectStream Multi-path, Fast Reconnect, WebSocket Reverse Connect security, and NVIDIA Blackwell GPU optimizations. Demonstrations highlighted seamless network failover, sub-10-second initial connections, 4K 60 FPS rendering with encoder preemption, and advanced HID device redirection.

## Key Takeaways

- DirectStream Rebranded Stack: DirectStream is the new official branding for the platform powering Windows 365 and Azure Virtual Desktop, built on RDP foundation elements with cloud-native enhancements like WebSocket Reverse Connect (eliminating public IP exposure and port 3389 requirements).
- DirectStream Multi-path & Global Turn Infrastructure: Pre-negotiates multiple TCP/UDP paths across 42+ global turn/stun regions, increasing average user time between failures from ~5 hours to 15 hours and reducing customer disconnects from thousands daily to sub-400 monthly.
- Fast Reconnect & Connection Optimization: Initial connection speeds achieve desktop access in under 10 seconds, while Fast Reconnect caches token hashes to instantly resume sessions after disruptions like closing a laptop lid or changing conference rooms.
- NVIDIA Blackwell GPU Integration & Encoder Preemption: Partnership with NVIDIA brings support for the RTX 6000 Pro Server Edition (Blackwell architecture), featuring 30% more efficient dirty rectangle detection, algorithmic launching hints, and novel encoder preemption to guarantee fair-share performance among VM neighbors.
- Next-Gen Encoders & Super Chroma: A custom-built next-generation encoder delivers 4K 60 FPS video at under 40 Mbps (50-60% more efficient than HEVC), paired with Super chroma that captures 420 on the server and upsamples to 444 on the client.
- Advanced Redirections & HID Support: Expanded redirection capabilities support complex Human Interface Devices (such as Logitech creative rings) interacting with 3D workloads like Blender, alongside MMR 1.5 optimizations and an SDK for third-party call center communications software.
- Security and Preview Availability: Incorporates short path for private links and maintains full backward compatibility with RDP, with a private preview currently available for upcoming Q1 features.
