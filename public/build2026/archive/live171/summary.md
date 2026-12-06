## Short Summary

Marco Casalaina (VP Products, CoreAI) and developer advocate Ayca Bas explain the four IQs (Web IQ, Foundry IQ, Fabric IQ and Work IQ) that ground agents in real enterprise context. They demo a refund-processing agent that calls all of them, built with Copilot CLI, and then show it published as an agent template in A365 with its own identity, inbox and org chart entry. The takeaway is that the IQs reduce context rot but agents still need good tool-use instructions.

## Key Takeaways

- **The Four IQs**: Web IQ connects web knowledge. Work IQ connects Microsoft 365 data such as email and Teams. Fabric IQ gives headless access to structured data. Foundry IQ provides agentic retrieval over unstructured data like blob stores, search indices and SharePoint.
- **Purpose**: A main goal is preventing context rot by not putting all data context into each agent, and replacing simple RAG with agentic retrieval.
- **Instructions Still Matter**: The services are very new. The demo agent went through many instruction iterations, with descriptions of each IQ, mapping rules for Fabric IQ, rules for Work IQ search versus actions, and JSON query examples. Plugging them in works, but tuned instructions give better performance.
- **Demo Flow**: The traces showed the agent checking email, calling Fabric IQ and Foundry IQ to find a customer's package and policy, then issuing a refund and replying by email.
- **Agent Template in A365**: Casalaina turned the Foundry agent into an A365 agent template, so each instance appears in the org chart reporting to its creator and has its own Teams presence and email address.
- **Own Identity vs On Behalf Of**: An on-behalf-of agent can do anything the user can. An agent with its own identity has separate permissions, for example allowed to send emails but not delete OneDrive files, which fits many deployments better.
- **Learning Resources**: An IQ series is at ak.ms/iq-series, with episodes on Foundry IQ and Work IQ now, Fabric IQ and Web IQ coming, and a digital badge for completing the cookbooks and episodes.
