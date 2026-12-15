---
name: PPDA CMS
title: PPDA Contract Management System - Mobile App
client: Public Procurement and Disposal of Public Assets Authority
clientShort: PPDA
country: Uganda
city: Kampala
lat: 0.3136
lon: 32.5811
year: 2025
roleType: lead
role: Lead developer · lead for maintenance & evolution
platform: Mobile app · Flutter + Laravel API
stack: [Flutter, Dart, SQLite, Firebase Messaging, Laravel, REST API, Figma]
outcome: "Civil society monitors report on government contracts from site, with photo evidence, follow-ups and checklists."
featured: true
rank: { govtech: 1, lead: 2, remote: 3, ai: 7 }
tint: teal
metrics:
  - { value: "3+", label: "photos required on every site report" }
  - { value: "2025", label: "first commit to Play Store release" }
  - { value: "500+", label: "Play Store downloads" }
arch:
  - { label: Flutter app, detail: "Projects, site reports with photos, follow-ups, checklists, polls" }
  - { label: REST API, detail: "Laravel endpoints built for the mobile client" }
  - { label: CMS platform, detail: "PPDA's contract management records and web console" }
  - { label: Push, detail: "Firebase notifications when a report is reviewed" }
link: https://play.google.com/store/apps/details?id=org.newwave.ppda_app
cover: ../../assets/projects/ppda-signin.jpg
gallery: [../../assets/projects/ppda-store-welcome.jpg, ../../assets/projects/ppda-store-login.jpg, ../../assets/projects/ppda-signin.jpg, ../../assets/projects/ppda-store-faqs.jpg]
---

## The problem
Uganda's Public Procurement and Disposal of Public Assets Authority (PPDA) monitors how public contracts are delivered. Civil society organisations help it watch: the evidence is on site, in a road, a building or a delivery. The people who see it needed a way to report from there.

## The app
The **Contract Monitoring System** app, a Flutter app on PPDA's Contract Management System for civil society monitors:

- **Projects**: each contract's details, in the hand of the person monitoring it
- **Project reports** with at least three photos as evidence, and resubmission when a report is rejected
- **Follow-ups, checklists and defects** to track what was found and what has to be fixed
- **Polls** for collecting views
- **Offline sync**, so reports can be written with no signal and sent later
- **Notifications**, a user manual, FAQs and account management, including deactivation

## What I did
As part of the New Wave Technologies team, I was **lead developer of the mobile app** from its first commit in March 2025. I designed the screens in Figma and built the app, and on the Laravel back end I built the endpoints it uses: reports and rejected-report resubmission, follow-ups, checklists, defects, polls, notifications and password recovery. I took it through the Play Store release requirements (Android API 35, media-permission policy) and I lead its **maintenance and evolution**.
