---
name: MWE Performance Reporting
title: Ministry of Water and Environment - Performance Reporting System
client: Ministry of Water and Environment
clientShort: MWE
country: Uganda
city: Kampala
lat: 0.3176
lon: 32.6425
year: 2023
roleType: team
role: Development team member
platform: Web system · React (PrimeReact) + Laravel
stack: [React, PrimeReact, Laravel, MySQL]
outcome: A ministry's projects and departments reported against their indicators, rolled up automatically.
rank: { govtech: 8, lead: 10, remote: 8, ai: 11 }
tint: teal
cover: ../../assets/projects/mwe-signin.jpg
gallery: [../../assets/projects/mwe-signin.jpg]
---

## The system
A performance-reporting system for Uganda's Ministry of Water and Environment: project and department reports against output indicators, and budget absorption.

## What I did
As part of the New Wave Technologies team (December 2023 to March 2024), I built the **report aggregation** in both the Laravel back end and the React front end:

- **Project and department reports** that roll up indicator values across projects
- **Aggregation rules**: percentage and non-percentage indicators handled separately, a correct budget **absorption rate**, and no division-by-zero on empty data
- Filtering by year and report previews
