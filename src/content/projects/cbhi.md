---
name: CBHI
title: CBHI Management Platform — Community-Based Health Insurance
client: Uganda Healthcare Federation
clientShort: UHF
country: Uganda
city: Kampala
lat: 0.3476
lon: 32.6025
year: 2026
roleType: lead
role: Lead developer · requirements, data model, API and console
platform: Web platform · Next.js + Laravel API
stack: [Next.js, TypeScript, React, Laravel, REST API, MySQL]
outcome: One platform to run community health insurance schemes, from membership and benefits to bills, referrals and fraud checks.
featured: true
rank: { govtech: 3, lead: 1, remote: 1, ai: 5 }
tint: terracotta
cover: ../../assets/projects/cbhi-login.jpg
gallery: [../../assets/projects/cbhi-login.jpg]
metrics:
  - { value: "12", label: "console modules, from schemes to duplicate-claim flags" }
  - { value: "14", label: "data models in the domain" }
  - { value: "Sep–Oct 2026", label: "requirements to a working platform" }
arch:
  - { label: Next.js console, detail: "Schemes, benefit packages, members, facilities, bills, referrals, audit trail" }
  - { label: Laravel API, detail: Eligibility and claims API with a rules engine for ceilings and co-payments }
  - { label: MySQL, detail: Membership, benefits and claims model designed from the requirements }
  - { label: Facilities, detail: Health facilities, including MRDRS sites, check eligibility and submit bills }
---

## The problem
Community-Based Health Insurance lets households pool small contributions to pay for care. Running a scheme fairly means knowing who is covered, what each benefit allows, how much the member pays, and which claims are real, at every facility, every day.

## The system
A standalone platform for scheme administration. Super admins, scheme managers and facilities each sign in to their own view of:

- **Schemes and benefit packages**, with benefit categories, ceilings and sub-limits
- **Members and their status**, with tiers, waiting periods and reinstatement
- **Bills and referrals**, with co-payment rules and referral enforcement
- **Duplicate-claim flags**, which catch the same service billed twice
- **An audit trail** of every change

Facilities reach it through an **eligibility and claims API**, so a facility's own records system can check a member and submit a bill at the point of care.

## What I did
As part of the New Wave Technologies team, I am the **lead developer**: I wrote the platform's code, both the Laravel API and the Next.js console. I turned the finalised scope (membership, benefits, cost-sharing, pre-authorisation, referrals, duplicate detection and the claims API) into a data model, built the rules engine's first release, and added the duplicate claim and bill detection.

<!-- TODO(Zindazed): schemes, members or facilities onboarded once live. -->
