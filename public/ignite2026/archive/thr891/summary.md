## Short Summary

In Microsoft Ignite 2026 session THR891, presenters Aria and Ahmed provided a live-demo-focused look behind the scenes of patch management across Windows client and server devices, drivers, AI models, and applications using Microsoft Intune and Autopatch. They demonstrated granular quality and driver update controls, maintenance windows, preview OS reliability reporting with stop-error code tracking, and automated enterprise app updates. They also discussed upcoming capabilities such as server OS onboarding in Intune and expanded trusted catalog partnerships.

## Key Takeaways

- Microsoft Autopatch and Windows Update client policies are unified under the same management experience, allowing IT administrators to manage update rings or use granular quality update approvals (including security updates, hotpatching, and quick machine recovery for outages).
- New preview OS reliability reporting inside Intune tracks stop-error codes, crash failure module names, and update correlations to help admins investigate issues by viewing affected devices directly.
- Maintenance windows are rolling out in Intune under managed devices, enabling admins to configure specific download, install, and restart windows (with commercial customers getting one mandatory reboot a month starting early 2027 to align driver reboots with OS security updates).
- Intune Enterprise App Management introduces automated app updates, enabling admins to establish update rings and deadlines for third-party applications or disable automatic updates to manually pin specific critical app versions.
- Feature update rollouts utilize automatic safeguards that temporarily block devices from upgrading when potential crashes or regressions are detected, preventing widespread issues (though safeguards can be overridden if desired).
- Server OS management via Intune Autopatch is entering preview (starting with server previews like Server 2028), bringing modern cloud-managed patching to server estates.
- Microsoft is expanding its trusted app catalog through partnerships with the Microsoft Store to address the gap between managed enterprise apps and unmanaged user-installed software.
