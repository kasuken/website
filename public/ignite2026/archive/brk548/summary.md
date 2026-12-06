## Short Summary

In session BRK548 at Microsoft Ignite 2026, Replit's Carl Cortright detailed how the platform scales agent orchestration and deployment on Azure, enabling a 3x increase in engineer output while maintaining flat incident rates. The session showcased Replit's full-stack cloud agent architecture, its newly announced Microsoft Fabric general availability (GA) integration, and long-running agent "missions," while previewing upcoming Cloud Prem enterprise offerings.

## Key Takeaways

- Globally Distributed Cellular Architecture: Replit uses a cellular architecture hosted in Kubernetes on Azure, providing strong separation of user data, scalability beyond single-cloud limits, and the foundation for bring-your-own-cloud (BYOC) and single-tenant deployments.
- Macaron Model for Delegated Authority: To manage agent identity and security, user permissions are delegated and scoped down using a "macaron model," allowing actions to be strictly attributed to both the initializing user and the specific agent.
- Durable Execution via Restate: Replit relies on Restate for durable objects and push-model execution, ensuring agent state persists across failures and supports long workloads like multi-week "missions" (e.g., ad spend optimization).
- Defense-in-Depth Micro VM Sandboxing: Each chat agent runs inside an isolated micro VM within a Kubernetes cluster that treats generated code as untrusted input, with granular controls over file system, network, and credential access.
- Microsoft Fabric GA & Long-Running Missions: Replit announced general availability for its Microsoft Fabric integration and introduced "missions," enabling agents to perform complex, multi-week automated tasks.
- Upcoming Cloud Prem Offering: Replit previewed its Cloud Prem offering launching later in the year, enabling enterprises to deploy an entire Replit cell directly into their Azure tenant to securely own agent usage, data, and sandboxes.
- Amplified Internal Engineering Output: By dogfooding its own agentic platform internally, Replit achieved a 3x to 4x increase in output per engineer with declining revert rates, with over one-third of pull requests approved by autonomous agentic review systems.
