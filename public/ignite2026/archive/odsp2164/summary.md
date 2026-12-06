## Short Summary

Gene Moody, Field CTO at Action1, argues that the real question for IT teams is no longer whether to use AI, but how much authority to give it. Drawing on Action1's 2024 and 2026 surveys of system administrators, he shows that AI adoption in operations is growing far slower than predicted, and that trust depends heavily on consequences: far more admins would let AI decide when to patch a workstation than a production server. The session offers a practical framework for bounding AI authority with least privilege, separated agent capabilities, human-defined limits and full decision traceability.

## Key Takeaways

- Asking AI for an answer is different from giving it authority to act on that answer; when you accept a recommendation, you still own the decision and its consequences.
- Action1's survey data shows the gap between expectation and reality: in 2024 about two-thirds of admins expected AI to fully automate patch prioritization by 2026, but only 16–20% reported any of those functions as AI-driven in 2026.
- Trust follows consequences: 48% of respondents would trust AI to decide when to patch a workstation, but only 17% would trust it for a production server.
- Most AI risk lives in missing decision context, such as business-critical dependencies, changed maintenance windows or compensating controls, rather than in a lack of technical intelligence.
- Size AI authority by asking what happens if it is wrong: consider permanence, blast radius, observability, recoverability and business impact.
- Give agents information, not authority: expose a controlled service that returns only approved data instead of granting direct database access.
- Separate sensitive authorities across agents so one compromised or misled agent cannot chain together infrastructure, security, accounting and identity privileges.
- Instead of a human approving every step, which can be too slow during an active attack, humans should define explicit, revocable boundaries: permitted actions, maximum blast radius, evidence requirements, escalation conditions and recovery mechanisms.

## Five Principles for Safe AI Autonomy

1. Start with demonstrated capability and grant responsibility only where AI has proven reliable.
2. Increase authority gradually, from analysis to recommendation to controlled action.
3. Bound every capability by defining exactly what the AI can see, change and affect.
4. Limit the blast radius so a single wrong decision cannot become an enterprise-wide event.
5. Separate sensitive authorities so no single agent holds every privilege required for a sensitive operation.

## Decision Traceability

Logging is not enough. For every consequential AI decision, teams should be able to reconstruct what the system saw, which information it used, which policy it applied, what it decided, what authority it exercised, what it changed and what happened afterward.

## Questions to Ask Before Granting Autonomy

- Should this system have the authority to make this decision?
- What information does it need, and what is the maximum damage if it is wrong?
- What other authorities can it reach, directly or through other agents?
- Can we reconstruct what happened, and, most importantly, can we isolate, control and stop it?
