## Short Summary

Erika Heidi, Staff DevRel Engineer at Chainguard, presents five strategies for hardening GitHub Actions against supply chain attacks, using the Trivy compromise as a recurring example. She demonstrates asking the Copilot agent to audit a deliberately vulnerable repo and then covers minimizing attack surface, pulling from trusted sources, pinning to digests and replacing long-lived tokens with short-lived ones. The session ends with a five-point checklist to apply immediately.

## Key Takeaways

- **Inspect for Insecure Defaults**: Look for `pull_request_target` with execution of PR code, broad long-lived personal access tokens, shell execution manipulable by outsiders, actions pinned by tag, and unprotected main branch and release tags; a Copilot agent prompt asking it to evaluate your GitHub Actions found these issues in her demo repo.
- **Why pull_request_target Is Dangerous**: It runs PR code in the context of the main branch with its secrets and environment variables, enabling exfiltration; she says this method was used in the initial Trivy exploitation, along with a PAT with broad privileges.
- **Protect Branches and Tags**: Enable protections in repo settings (off by default) so release tags cannot be rewritten and nobody, including an attacker with a stolen PAT, can push directly to main.
- **Minimize Attack Surface**: Remove what the runtime does not need, including transitive dependencies, by using minimal container images; her example is a Chainguard Python image with four CVEs versus 579 for the default Docker Hub Python image.
- **Pull from Trusted Sources**: She states that 98% or more of malware is inserted during build and distribution, bypassing source review (for example ghost releases); Chainguard Libraries for Python, Java and JavaScript are built in tamper-proof environments, run no pre- or post-install scripts and are said to avoid over 90% of such risks.
- **Pin to Digest, Not Tag**: Tags can be rewritten (in the Trivy attack previous tags were repointed to one malicious commit), so pin actions and container images to a digest and keep them current with Digestabot, a free open-source tool from Chainguard that opens pull requests with updated digests.
- **Ban Long-Lived PATs**: Trivy had an org-wide PAT exfiltrated, giving attackers full control; use short-lived, narrowly scoped tokens, for example via Octo-STS, a free GitHub app built on Sigstore and Cosign concepts that issues temporary credentials.
