---
name: E-health Licensing
title: E-health Licensing Platform - AHPC & UMDPC
client: Allied Health Professionals Council & Uganda Medical and Dental Practitioners Council
clientShort: AHPC · UMDPC
country: Uganda
city: Kampala
lat: 0.3576
lon: 32.5525
year: 2025
roleType: team
role: Developer · health-facility licensing module
platform: Web platform · Yii 2
stack: [Yii 2, PHP, MySQL, Excel export]
outcome: Health facilities registered, inspected, licensed and renewed online by Uganda's allied-health regulator.
rank: { govtech: 12, lead: 12, remote: 12, ai: 6 }
tint: clay
link: https://www.ehealthlicense.go.ug
cover: ../../assets/projects/ehealth-home.jpg
gallery: [../../assets/projects/ehealth-home.jpg, ../../assets/projects/ehealth-find.jpg, ../../assets/projects/ehealth-cpd.jpg, ../../assets/projects/ehealth-register.jpg, ../../assets/projects/ehealth-login.jpg]
metrics:
  - { value: "130+", label: "commits since January 2025" }
  - { value: "2", label: "regulators on the platform" }
---

## The platform
An e-licensing platform used by two of Uganda's health-profession regulators, the Allied Health Professionals Council (AHPC) and the Uganda Medical and Dental Practitioners Council (UMDPC). It has run since 2019.

## What I did
As part of the New Wave Technologies team, I have worked on it since January 2025, with over 130 commits. Most recently I built the **AHPC health-facility licensing** flow, end to end:

- **Registration** of a facility, and provisioning its owner, with email confirmation first
- **Self-assessment** by the facility, then **inspection** against seeded checklists, keeping earlier checklists and handling change requests
- **Licence generation**, licence history and corrected licence numbers
- **Renewals**, with arrears and dates, and the facility's own reports
- **Debtors reports** and an Excel export that copes with large data
- Foreign licences shown under a practitioner's certificates
