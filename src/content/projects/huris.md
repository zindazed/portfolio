---
name: HURIS
title: HURIS - Human Rights Information System Mobile App
client: Uganda Human Rights Commission
clientShort: UHRC
country: Uganda
city: Kampala
lat: 0.3326
lon: 32.5686
year: 2026
roleType: lead
role: Lead developer · lead for maintenance & evolution
platform: Mobile app · Flutter + Laravel API
stack: [Flutter, Dart, SQLite, Firebase Messaging, Laravel API, Figma]
outcome: Citizens can lodge and follow a human-rights complaint, learn their rights and reach the Commission from their phone.
featured: true
rank: { govtech: 2, lead: 3, remote: 4, ai: 8 }
tint: clay
cover: ../../assets/projects/huris-complaint.jpg
gallery: [../../assets/projects/huris-complaint.jpg, ../../assets/projects/huris-home.jpg, ../../assets/projects/huris-rights.jpg, ../../assets/projects/huris-offices.jpg]
metrics:
  - { value: "25", label: "screens in the app" }
  - { value: "Mar–Aug 2026", label: "first commit to release" }
arch:
  - { label: Flutter app, detail: "Complaints, chat, rights education, regional offices" }
  - { label: On the device, detail: "SQLite cache and secure storage for the signed-in account" }
  - { label: Laravel API, detail: "The Commission's HURIS case system" }
  - { label: Push, detail: "Firebase Cloud Messaging for complaint updates" }
---

## The problem
The Uganda Human Rights Commission handles complaints from across the country. For many people, getting a complaint to the Commission, and hearing back, meant travelling to an office.

## The app
A Flutter app for the public, on Android and iOS:

- **Lodge a complaint** in an 8-step form (complainant, victims, relatives, respondents, statement, evidence, attachments), with the GPS location, then follow its progress
- **AI Fill**: upload a written statement or document and the form fills itself from it, with a confidence score, for the person to check
- **Live chat** with the Commission's support desk from inside the app
- **Learn your rights**: the Bill of Rights and the Commission's thematic areas, from civil and political rights to group rights
- **Find one of the Commission's 14 regional offices**, with contacts and the districts each covers
- **Notifications** when something changes, plus FAQs and an account with secure password recovery by one-time code

## What I did
As part of the New Wave Technologies team, I am the **lead developer of the mobile app**: I built it from the first commit (March 2026) to release (August 2026) on the team's Laravel API. I built the complaint wizard and the app side of AI Fill, chat, the human-rights content, regional offices, notifications and the sign-in and password-recovery flow, and I lead its **maintenance and evolution**.
