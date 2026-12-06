## Short Summary

In this Microsoft Ignite 2026 session, Jeff Johnson explores how organizations can extend Microsoft Intune, Azure Virtual Desktop (AVD), and Copilot using Digital Employee Experience (DEX) telemetry and autonomous endpoint management. The presentation demonstrates how collecting high-frequency device telemetry every three seconds enables proactive troubleshooting of slow logons, network latency, and application crashes across physical and cloud environments. Furthermore, it showcases how integrating AI tools like Copilot with DEX datasets via MCP servers and autonomous agents facilitates automated remediation, workflow building, and PII detection.

## Key Takeaways

- High-frequency DEX telemetry captures device performance data every three seconds to catch performance peaks and valleys that minute-level polling misses.
- An active overlay plugin integrates DEX visibility directly into Microsoft Intune and service desk workflows, allowing administrators to execute scripts and remote shells without leaving their primary tool.
- End-to-end visibility distinguishes whether latency or performance issues originate on the local client device or the Azure Virtual Desktop (AVD) / Windows 365 Cloud PC.
- Granular logon troubleshooting breaks down every step of the logon process (GPOs, WMI filters, scripts, printers), including a specialized "tapped app" feature for healthcare badge logins.
- Copilot and autonomous agents (such as ControlUp's "Resolve") leverage Model Context Protocol (MCP) servers to query DEX telemetry data and perform human-in-the-loop troubleshooting and remediation.
- Endpoint AI monitoring detects when users input sensitive PII (such as credit cards or social security numbers) into chat boxes, enabling targeted user "nudges" rather than hard blocks.
- Industry projections cited from Gartner indicate that combining DEX data and AI can reduce total cost of ownership (TCO) by 30% and cut help desk call volumes by up to 80%.
