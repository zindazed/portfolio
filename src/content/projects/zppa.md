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
outcome: "Load-tested Zambia's public procurement system to 3,000 concurrent users: 1.88 million requests, 99% served."
rank: { govtech: 5, lead: 9, remote: 7, ai: 10 }
tint: teal
metrics:
  - { value: "3,000", label: "concurrent virtual users" }
  - { value: "1.88M", label: "requests in 34 minutes" }
  - { value: "99%", label: "served successfully" }
  - { value: "335 ms", label: "95th-percentile response" }
---

## The question
Before Zambia's public procurement system goes to its users, the Zambia Public Procurement Authority (ZPPA) needs to know how much traffic it can take, and where it breaks.

## What I did
As part of the New Wave Technologies team, I carried out system testing and **performance testing** with **k6**, in four stages:

- **Smoke test**: does every request succeed under trivial load?
- **Load test**: 50 concurrent users. 23,791 requests, **0 failures**, 95% answered in under **277 ms**.
- **Stress test**: ramping until something gives.
- **True stress test**: ramping in stages to **3,000 concurrent users** over 34 minutes, with retries, and set to stop only if errors stayed above 30% for 45 seconds. The system served **1.88 million requests**, **99% successfully**, with 95% answered in under **335 ms**.

I also ran **two rounds of automated security testing** (OWASP ZAP) on the procurement portal's staging system, in April and June 2026, before it went to production.

On the way I found that the first stress run was limited by the testing machine, not the server: Windows ran out of network ports at 500 users. I widened the port range and re-ran, so the results measure ZPPA's system.
