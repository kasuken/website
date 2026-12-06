## Short Summary

Qualcomm's Meghana Rao and Morris Novello join Darren Oberst of LLMWare to show how to build scheduled, multi-step agent workflows that run locally on Snapdragon X Series PCs using NPU-optimized models from Microsoft Foundry. Using LLMWare's no-code Model HQ app, they build a JIRA workflow that pulls issues, filters critical ones, summarizes each with a small language model on the NPU and emails the results. They then show the same agent called through a local API and SDK and shared as a ZIP file.

## Key Takeaways

- **Why Local Scheduled Agents**: Many enterprise workflows are repetitive, multi-step and security-sensitive, and do not need a prompt each time. Running locally avoids token charges and privacy risk.
- **Stack**: Model HQ sits in the middle, integrating with Foundry Local and other model repositories, using Windows ML or ONNX Runtime APIs and the Qualcomm execution providers to run on the Hexagon NPU. The demo used a model optimized for the Snapdragon X2.
- **No-Code Workflow**: Drag-and-drop components pull from the JIRA API, filter for open critical issues, summarize each row with a small model and send an email. The video version took about 15 minutes to build, and outputs can be CSV, Excel or PowerPoint, shared by email, Teams or Slack.
- **Live Demo Result**: The workflow pulled live JIRA data and ran its inferences quickly with the NPU active in Task Manager. Only the JIRA pull needs the network, and a fully air-gapped version exists.
- **Programmatic Access**: All functionality can be exposed as a background Windows service API on localhost (or an external port). With the SDK, `call agent` launches the agent asynchronously and returns an execution ID, then a get-outputs call returns a ZIP of results. It can be scheduled and keeps running without the app open.
- **Sharing**: An agent distills to a few hundred lines of JSON configuration plus data assets and can be zipped and emailed or posted on SharePoint, with no credentials shared. A server component can scale it beyond a laptop.
- **Mixing Local and Cloud Models**: The catalog has about 200 models, including cloud models such as Gemini, which can be added as a single node for hard steps while the rest stays local.
- **Snapdragon Advantage**: The speaker cited 80 TOPS on the latest X2 NPU as unlocking larger models faster. Model HQ is a commercial product, with 15 other scenarios at the Qualcomm booth.
