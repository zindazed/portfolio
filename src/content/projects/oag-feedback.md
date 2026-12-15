---
name: OAG Citizen Feedback
title: OAG Citizen Feedback Platform - Mobile App
client: Office of the Auditor General
clientShort: OAG
country: Uganda
city: Kampala
lat: 0.3036
lon: 32.5625
year: 2024
roleType: maintenance
role: Lead for maintenance & evolution (since 2025)
platform: Mobile app · Flutter + Laravel
stack: [Flutter, Dart, Firebase, Laravel, REST API, MySQL]
outcome: Citizens report on public services and projects straight to the Auditor General, by text, audio or video, even anonymously.
featured: true
rank: { govtech: 4, lead: 5, remote: 5, ai: 3 }
tint: terracotta
metrics:
  - { value: "1K+", label: "Play Store downloads" }
arch:
  - { label: Flutter app, detail: Citizens submit feedback on public projects }
  - { label: Laravel API, detail: Intake, moderation and routing }
  - { label: Web dashboard, detail: Feedback tracking and maps for OAG staff }
link: https://play.google.com/store/apps/details?id=org.omnitech.citizen_feedback
cover: ../../assets/projects/oag-app-home.jpg
gallery: [../../assets/projects/oag-app-home.jpg, ../../assets/projects/oag-app-start.jpg, ../../assets/projects/oag-app-register.jpg, ../../assets/projects/oag-app-login.jpg, ../../assets/projects/oag-app-about.jpg, ../../assets/projects/oag-dash-login.jpg]
---

## The problem
The Office of the Auditor General audits how public money is spent. Citizens often see the results first: the road, the school, the clinic.

## The app
The Citizen Feedback app gives them a direct line to the Auditor General:

- **Feedback on government services and projects**, by sector, with a guided set of questions and attachments, including **audio and video**
- **Comments to the OAG** on its own work, by topic
- **Polls**, with results, targeted by location
- **Anonymous use**: people can give feedback without registering
- Notifications, and sign-in by **one-time code**

## What I did
As part of the New Wave Technologies team, I have **led the app's maintenance and evolution since January 2025**. The app was first built in 2021, and my work includes:

- **Version 2**: one-time-code sign-in, national location data, and a consistent app identity
- **Moving it to the live server**, with new contact channels and account changes
- **Firebase messaging** with read receipts on messages
- On the Laravel back end and the React web dashboard (since 2024), **location-targeted polls**, poll permissions for groups, and app-user updates

The OAG web dashboard was also put through an automated security scan (OWASP ZAP) before release.
