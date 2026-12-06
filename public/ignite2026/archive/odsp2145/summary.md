## Short Summary

This Microsoft Ignite 2026 session demonstrates CiraSync, a cloud service that automates and synchronizes Microsoft 365 contacts and calendars directly to users' native mobile devices without requiring a separate app. Speaker Sade Stephenson showcases how IT teams can use flexible sync tunnels and distribution logic to target specific user groups, such as scoping frontline workers to department-only contacts or giving HR full directory access. The session highlights how this automation saves administrative support hours, solves offline visibility issues, and handles shared kiosk or frontline device environments securely at enterprise scale.

## Key Takeaways

- CiraSync authenticates Microsoft 365 tenants securely via Microsoft Graph using permission scopes and admin consents set up during initial configuration.
- It writes clean, normalized contact and calendar data directly into native mobile address books and calendars using standard Exchange ActiveSync and Outlook sync mechanisms, eliminating the need for an end-user app.
- IT administrators can configure granular sync tunnels via the console by selecting specific sources (such as distribution lists, global address lists, or mailboxes) and targeted user groups.
- The demo highlights two core use cases: scoping frontline staff to receive only their specific department's contacts, and providing HR with full directory access to all staff contact information.
- For frontline and shared device environments (retail, healthcare, field services, kiosk setups), CiraSync prevents information overload by syncing only role-specific data like local team rosters, on-call shift contacts, and location calendars.
- The platform eliminates manual data entry and recurring support tickets associated with native Global Address List (GAL) limitations, such as lack of offline access and rigid directory views.
- Administrators can manually trigger updates across devices instantly by clicking 'Sync now' within the CiraSync console.
