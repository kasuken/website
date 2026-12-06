## Short Summary

In session LIVE122 at Microsoft Ignite 2026, Peter Waxman and Amy discussed and busted common endpoint security myths regarding Windows in the agentic era. They demonstrated how Windows simplifies security management with the new preview Windows Baseline Protection settings, neutralizes administrator risk using Just-In-Time Windows Hello-authenticated admin protection, and securely contains AI agents using Microsoft Execution Containers (MXC).

## Key Takeaways

- Windows Baseline Protection simplifies individual security settings into a single yes/no evaluation in the settings app (currently in preview) with hardware-backed attestation.
- Admin protection prevents malware from inheriting admin rights when users run as admin by granting administrator privileges just-in-time only after a Windows Hello authentication gesture.
- Admin privileges are isolated to a temporary separate account session and automatically revert immediately after the authorized activity finishes.
- Microsoft Execution Containers (MXC) achieved general availability (GA) to contain AI agents such as GitHub Copilot running on Windows.
- MXC sandboxes restrict AI agents to specific local directories and block unauthorized file system access.
- MXC enforces network boundaries, restricting agent connections exclusively to allowed endpoints (such as GitHub) while denying everything else.
- MXC isolates AI agents in separate processes, protecting user memory and preventing agents from accessing unrelated user data.
