## Short Summary

At Microsoft Ignite 2026, ThreatLocker Lead Cybersecurity Engineer Kieran Human explored how attackers leverage AI for malware creation, evasion, and automated phishing campaigns, while discussing modern defense strategies. The session featured demonstrations of agentic AI generating ransomware patterns, local LLMs evading detection via on-the-fly command generation, reverse-proxy phishing (Evilginx) stealing credentials and session cookies, and Rubber Ducky infostealers. To counter these threats, the speaker recommended Zero Trust Cloud Access (ZTCA), application allowlisting, and ringfencing.

## Key Takeaways

- CVE reports have surged dramatically, with over 37,000 CVEs recorded in Q3 2026 alone—nearly double the volume of an entire year from 2021.
- ThreatLocker research into LameHug and APT28 demonstrated how malware uses local LLMs to generate on-the-fly commands and adapt to target operating systems to evade detection.
- An agentic AI demonstration showed an LLM executing a multi-step sequence (downloading an archiver, encrypting files, and permanently deleting originals via hard delete bypassing the Recycle Bin) that matches textbook ransomware behavior.
- Attackers are employing reverse-proxy tools like Evilginx to impersonate Microsoft login pages, steal credentials and session cookies, and bypass MFA—requiring mitigations like Zero Trust Cloud Access (ZTCA) to block logins from unprotected devices.
- AI-assisted attacks also include clipboard hijackers (such as a Bitcoin info-stealer built 99% with AI and deployed via Rubber Ducky) and ClickFix social engineering tricks.
- Application allowlisting (deny-by-default control) and ringfencing are highlighted as essential defenses to stop unknown software, fileless attacks, and tool-chaining.
- Managed Detection and Response (MDR) services act as a vital human-verified backup to automatically flag suspicious activities or test environments.
