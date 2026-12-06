## Short Summary

Azure Linux product managers Jim Perrin and Poorvi Narang explain Azure Linux 4.0, built on Fedora, and demo the same Python app running on WSL, an Azure VM and AKS with Azure Container Linux. They cover the Fedora-based "declarative deviations" strategy, security-by-default settings and the immutable Azure Container Linux, which went generally available at Build. The conclusion is that one OS across laptop, VM and Kubernetes gives developers consistent kernel, libraries and Python, so what they validate in one place carries to the others.

## Key Takeaways

- **Fedora upstream, declared deviations**: Azure Linux 4.0 uses Fedora as its upstream, with all source public on GitHub and deviations declared clearly. Microsoft adds program management on top: FIPS and FedRAMP compliance, consistent release timing and CVE fixes, and ISV support through the Fedora ecosystem.
- **One OS everywhere**: The demo ran the same Python app on Azure Linux 4.0 in WSL, on an Azure Linux 4.0 VM and on AKS with Azure Container Linux. Azure Linux and Azure Container Linux are built from the same sources and binaries.
- **Release status**: The Azure Linux 4.0 VM image is in public preview, WSL is a fast follow for preview, and Azure Container Linux is generally available (currently on 3.0 with a 6.6-based kernel, moving to 4.0 when it reaches GA).
- **Kernel and tooling**: The 4.0 VM runs the 6.18 kernel (latest upstream) maintained for the distribution's lifetime, uses DNF 5 (Azure CLI installed in seconds) and works with Azure Update Manager and other Azure tooling.
- **Security out of the box**: SELinux is enforcing by default, firewalld is enabled with only SSH allowed (plus a DHCPv6 client rule for IPv6), and ports must be opened explicitly. The image is lean, with the graphical stack removed, giving a smaller attack surface and fewer CVEs.
- **Azure Container Linux**: An immutable, hardened image derived from Flatcar (contributed to the CNCF, which is still supported upstream, and the speakers said the rumor that Flatcar is being deprecated is not true). It consolidates the two immutable AKS images, uses Secure Boot, dm-verity and a read-only file system, and uses SELinux rather than AppArmor, which may require conversion work.
- **Getting involved**: Contact the team via GitHub and its community call for images or to become a validated software partner. In the Q&A, package firewall rules vary by package, documented in product docs and the declarative change state on GitHub.
