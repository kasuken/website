## Short Summary

Kerim Satirli, Senior Developer Advocate at HashiCorp, addresses the gap between what is in Terraform state and what actually runs in Azure subscriptions. He demonstrates Terraform Search (the `terraform query` command) to discover unmanaged Azure resources, generate configuration and import blocks, and then use a Sentinel policy to govern the imported resources. The conclusion is to use `terraform query` to bring unmanaged resources under management and Sentinel to enforce organizational policy.

## Key Takeaways

- **The Coverage Gap**: Teams usually claim 80 to 90 percent Terraform coverage, but comparing state with what runs in subscriptions typically shows 40 to 60 percent, because nobody measures it.
- **Why Resources Escape IaC**: Four common causes are "I'll codify it later" portal clicks, 2 a.m. incident fixes, inherited acquisitions, and proofs of concept that became production; the goal is a fast path back rather than preventing them.
- **AI Workload Risks**: Unmanaged GPU and ML resources hurt cost attribution (missing tags), network isolation between training and inference, agent managed-identity scopes not defined in code, and exposure such as public storage accounts.
- **Import Evolution**: The CLI `terraform import` works one resource at a time; import blocks (Terraform 1.5) add a plan-first review flow but you still must know the resource ID; Terraform Search, available in the CLI since Terraform 1.14 (November 2025), inverts this to "show me what's there, then generate config."
- **Three-Step Search Workflow**: Define a search query (for example unmanaged resources in a given resource group), run `terraform query`, which reuses the provider's Azure authentication, then export generated configuration to a `.tf` file with import blocks, reviewed through a normal plan and apply.
- **Demo Results**: In a resource group with roughly 30 unmanaged resources, querying a NAT gateway, security groups and two public IPs produced about 300 lines of resource definitions and import blocks (the speaker also mentions roughly 2,300 lines in total); avoid hard-coding names so the API returns matches.
- **Governance with Sentinel**: A Sentinel policy checked planned taggable resources for a missing or badly formatted owner tag and flagged the imported resources as non-compliant; the demo used soft-fail mode, with advice to move to hard-fail, and the Terraform Registry offers Azure policy packs and Terraform agent skills help automate setup.
