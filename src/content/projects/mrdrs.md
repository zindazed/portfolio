---
name: MRDRS
title: Medical Records & Data Reporting System
client: Uganda Healthcare Federation
clientShort: UHF
country: Uganda
city: Kampala
lat: 0.3676
lon: 32.5825
year: 2023
roleType: maintenance
role: Development team → now lead for maintenance & evolution
platform: Desktop app · Flutter, offline-first, DHIS2 sync
stack: [Flutter, Dart, SQLite, Laravel, REST API, DHIS2]
outcome: Health facilities keep records with no internet, and the data still reaches national reporting.
featured: true
rank: { govtech: 0, lead: 4, remote: 0, ai: 0 }
tint: teal
cover: ../../assets/projects/p4-min.jpg
gallery: [../../assets/projects/p4-min.jpg]
arch:
  - { label: Flutter desktop, detail: Patients, visits, triage, lab, billing, with an audit trail }
  - { label: Local database, detail: Works fully offline in low-connectivity facilities }
  - { label: Sync, detail: Pushes data up whenever a connection appears }
  - { label: DHIS2, detail: Feeds Uganda's national health reporting }
---

## The problem
Many health facilities can't count on the internet. Records still have to be kept, and reporting still has to reach **DHIS2**, the national health information system.

## What I did
I joined the development team that built MRDRS, a **desktop, offline-first** Flutter application that **syncs with DHIS2**. Today I **lead its maintenance and evolution**.

## Why it matters
Offline-first sync is one of the hardest problems in software, and in health it's the difference between data and no data. This is my favourite project to talk about.

<!-- TODO(Zindazed): facilities using it, records synced, screenshots at higher resolution. -->
