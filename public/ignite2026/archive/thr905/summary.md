## Short Summary

Microsoft Ignite 2026 session THR905 ('Intelligence at the edge') demonstrates how industrial enterprises like Fabrikam combine Azure IoT Operations, Azure Device Registry, Microsoft Fabric, and local AI (via Foundry Local) to bridge operational technology (OT) and IT. The session showcases over-the-air firmware updates, automated asset discovery using OPC UA and W3C Web of Things standards, visual inspection via edge cameras to fill missing sensor data, and automated closing-loop agentic operations powered by Fabric IQ MCP and Cowork.

## Key Takeaways

- Fabrikam uses Azure IoT Operations and Azure Device Registry with groups and jobs in premium to send over-the-air firmware updates (such as version 1.5) and firmware analysis to connected trucks from a single management plane without site visits.
- The Digital Operations Experience Portal connects industrial equipment automatically via out-of-the-box endpoints (OPC UA, ONVIF media, SQL Server) and stores discovered information models in a schema registry synced across edge and cloud.
- Partner Sight Machine integrates with Azure IoT Operations to build a unified information model adhering to the W3C Web of Things open standard, mirroring physical plant structures and equipment relationships.
- Fabrikam uses an Azure local small form factor box running Foundry Local AI with custom bring-your-model predictive AI inference connectors to perform visual inspection on legacy equipment (detecting open/closed safety doors).
- Azure IoT Operations includes a built-in MCP (Model Context Protocol) server and management actions that enable local small language models and automated data flow rules to dynamically adjust equipment speeds (e.g., slowing pallet movers from 100 RPM to 50 RPM when safety doors are open).
- Microsoft Fabric real-time intelligence routes data streams from Azure IoT Operations and IoT Hub into a single event house, powering cross-operation dashboards and semantic models combined with ontologies.
- Cowork with Fabric IQ MCP enables site managers to review recommendations, automatically draft Microsoft Word plans, update JSON information models, draft emails, and create presentation decks.
