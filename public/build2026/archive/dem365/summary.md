## Short Summary

Jared Rhodes demonstrates how .NET cross-platform applications built with .NET MAUI and Uno Platform can communicate directly with physical hardware over Bluetooth Low Energy (BLE), Near Field Communication (NFC), and USB. He explains why agentic coding workflows fail on hardware without physical verification and showcases a scripted remote hardware test harness in his Atlanta basement that lets GitHub Copilot deploy, execute, and observe line-by-line hardware tests.

## Key Takeaways

- Cross-platform frameworks like .NET MAUI and Uno Platform (which now offers an agent-first Studio with predefined skills and an MCP server) give .NET apps direct access to device sensors, radios, and physical-world context across iOS, Android, macOS, and Windows.
- Because AI coding agents cannot verify physical hardware interactions through unit tests or mocks alone, Rhodes built a scripted hardware test harness connecting a Mac mini via USB/ADB (Android), Python (iOS), and console (Raspberry Pi) to deploy apps and stream line-by-line test output back to GitHub Copilot.
- In a live remote demo against two stacked Android phones in his basement, Copilot invoked the NFC test harness, launched the apps in reader/writer mode, and detected that the Pixel B phone failed to receive the packet.
- BLE maps closely to REST concepts: GATT services (identified by standard or custom UUIDs like the Heart Rate Service) act like API root paths, characteristics act like endpoints with read (`GET`), write (`PUT`/`POST`), and notify/indicate (streaming) operations over raw byte payloads, and descriptors act like HTTP headers.
- NFC offers richer tag types and peer-to-peer reader/writer mode toggling than legacy RFID, enabling physical colocation verification and credential/URL exchange via tap.
- USB enumeration exchanges device descriptors and addresses across hubs for high-throughput bulk transfers, though iOS and macOS require Apple MFi certification hardware/licensing unlike Android.
