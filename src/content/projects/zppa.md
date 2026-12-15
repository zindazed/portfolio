---
name: ZPPA Web System
title: ZPPA Web System — QA & System Testing
client: Zambia Public Procurement Authority
clientShort: ZPPA
country: Zambia
city: Lusaka
lat: -15.3875
lon: 28.3228
year: 2026
roleType: qa
role: Performance & system tester
platform: Web system · load and stress testing
stack: [k6, JavaScript, Performance testing, System testing, QA]
outcome: "Performance, stress and security testing of Zambia's public procurement system before it went to production."
rank: { govtech: 5, lead: 9, remote: 7, ai: 10 }
tint: teal
cover: ../../assets/projects/zppa-supplier-portal.jpg
gallery: [../../assets/projects/zppa-supplier-portal.jpg, ../../assets/projects/zppa-open-data.jpg, ../../assets/projects/zppa-authority-signin.jpg]
metrics:
  - { value: "4", label: "stages of k6 performance testing" }
  - { value: "2", label: "rounds of OWASP ZAP security testing" }
---

## The question
Before Zambia's public procurement system goes to its users, the Zambia Public Procurement Authority (ZPPA) needs to know how much traffic it can take, and where it breaks.

## What I did
As part of the New Wave Technologies team, I carried out system testing and **performance testing** with **k6**, in four stages:

- **Smoke test**: does every request succeed under trivial load?
- **Load test**: the system under its expected number of concurrent users.
- **Stress test**: ramping the load until something gives.
- **True stress test**: ramping in stages far beyond expected traffic, with retries and an automatic stop if errors stayed high, to find the system's real limits.

I also ran **two rounds of automated security testing** (OWASP ZAP) on the procurement portal's staging system, in April and June 2026, before it went to production.

Along the way I found that an early stress run was limited by the testing machine rather than the server, fixed the test setup and re-ran, so the results measured ZPPA's system and not ours.
