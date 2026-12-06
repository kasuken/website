## Short Summary

In Microsoft Ignite 2026 session BRK286, GitHub's Steve Glass and Jeff Martin present practical defenses and new capabilities for securing GitHub Actions CI pipelines against multi-stage software supply chain attacks. The speakers demonstrate how GitHub Actions mitigates common vulnerabilities like pwn requests, cache poisoning, and tag hijacking through safer defaults, actions policies, action lock files, keyless app tokens, and the actions firewall. They also showcase how agentic workflows and Copilot cloud agents operate securely within Azure private networking (VNet injection).

## Key Takeaways

- Safer Defaults for Checkout: GitHub Actions now refuses checkout when the high-risk pull_request_target trigger is combined with pull_request head SHAs to prevent running untrusted external PR code against default branch contexts.
- Read-Only Cache Tokens & Cache Mode: GitHub issues read-only cache tokens to default branch runs without write permissions, and a new cache-mode YAML setting allows setting cache access to read, write, or none to prevent cache poisoning.
- Actions Policies: Backed by the rule sets framework, actions policies enforce rules at repository, organization, or enterprise levels to restrict which actors or entities can trigger specific workflow files.
- Actions Lock Files (GitHub CLI): A new CLI extension robustly pins direct dependencies, composite actions, and transitive sub-dependencies to immutable commit SHAs, validating against imposter commits at runtime.
- Keyless GitHub App Tokens: Coming soon, actions OIDC will mint short-lived tokens based on workflow trust policies, eliminating the need for persistent, long-lived private keys.
- Actions Firewall (Technical Preview): Operating via a nested VM on trusted host sides, actions firewall enforces domain allow lists (in audit or enforcement modes) to prevent data exfiltration from compromised actions.
- Azure Private Networking (VNet Injection): Enterprises can delegate subnets within Azure to GitHub for hosted runners and Copilot cloud agents, ensuring CI workloads adhere to existing VNet security rules and network security groups.
