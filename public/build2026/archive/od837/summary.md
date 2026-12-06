## Short Summary

Cosmos Darwin, a Product Manager on the Azure team, explains physical AI by demoing a basic agentic robot arm that follows messy spoken instructions, then unpacks how it runs entirely on a small industrial computer. The stack combines small form factor infrastructure managed from Azure, Foundry Local as a Linux container image, and Azure IoT Operations for telemetry. He closes by noting that all three pieces are available now in preview, so builders can try the same approach.

## Key Takeaways

- **Agentic Robot Demo**: A tabletop robot arm handled natural, rambling speech and mid-task changes ("wait, I changed my mind, give it to me"), because it continuously listens and watches; the speaker stresses it is a basic example, not a job-replacing robot.
- **Hardware Setup**: Everything ran on a Lenovo ThinkEdge SE100 (optional NVIDIA GPU, an RTX 2000 in this case) connected over USB to a UVC RGB camera, a UAC omnidirectional microphone and a 6-DOF robot arm, all inexpensive off-the-shelf parts.
- **Local Model Pipeline**: Nemotron Speech Streaming (NVIDIA speech-to-text, free in the Foundry Local catalog) transcribes audio, an open-vocabulary detector returns object coordinates and orientation, and a local Qwen3 1.7B model with tool calling chooses among four tools: Pick, Place, Pick-and-Place and Stop.
- **Conventional Robotics Still Does the Motion**: The language model only selects the tool call; the result is converted to planned movements executed by the arm, as in traditional robotics, with the added flexibility of interpreting messy human input.
- **Small Form Factor Management (Preview)**: Cloud provisioning and management previously limited to Azure Local on big servers now works for small industrial devices; the speaker provisioned Azure Linux via the portal using an ownership voucher, got an ARM resource, and granted colleague access through Entra ID instead of passwords or SSH keys.
- **Foundry Local Container on Linux (Preview)**: Run with K3s on Azure Linux alongside a Python app container; it exposes an OpenAI-compatible REST API, pulls a trusted model by name from the online catalog, then runs fully locally with no cloud calls, and auto-detects and enables GPU acceleration, which sped up Qwen reasoning many times in the speaker's tests.
- **Azure IoT Operations**: Installed as an extension, it provides connectors (OPC UA, HTTP, ONVIF), an industrial MQTT broker and data transformation into Microsoft Fabric; here it streamed the robot's grab coordinates to detect requests outside the arm's roughly half-meter reach.
