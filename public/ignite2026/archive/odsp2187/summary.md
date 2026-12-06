## Short Summary

Publicis Sapient demonstrated their 'Slingshot' AI platform running on Azure OpenAI and Azure Kubernetes, which modernizes legacy mainframe and COBOL applications. Instead of direct line-by-line syntax translation, Slingshot extracts pure business logic from COBOL code into flowcharts, technical specifications, and Behavior-Driven Development (BDD) use stories, then converts those specifications into cloud-native Java microservices with automated test files. This approach successfully helps enterprises eliminate decades of technical debt, such as assisting a U.S. healthcare provider with tens of thousands of COBOL screens.

## Key Takeaways

- Publicis Sapient's 'Slingshot' platform leverages Azure OpenAI and Azure Studio, running on Azure Kubernetes Service with FastAPI backends and configurable LLMs.
- The modernization process uses a two-stage approach: 'code to specification and design' followed by 'specification to code'.
- In the first stage, legacy COBOL code (such as a 6,000+ line university course inventory program) is analyzed to iteratively strip away technical implementation details and generate high-level and detailed flowcharts, technical pseudocode specifications, and BDD (Behavior-Driven Development) documents in Gherkin format.
- The BDD documents and configuration files are then fed into the second stage ('specification to code') to generate clean, cloud-native Java microservices rather than a direct line-by-line syntax translation.
- The platform breaks monolithic programs (e.g., single COBOL assets with thousands of lines) into decoupled services, such as dedicated services for inventory management and validations.
- Slingshot automatically generates feature definitions and automated test files that can be executed against the compiled code with visualized reports.
- The solution was demonstrated solving real-world modernization challenges for a U.S. healthcare provider managing tens of thousands of legacy COBOL mainframe screens.
