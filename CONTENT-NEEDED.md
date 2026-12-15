# What the site still needs from you

The site works today with what was in your CV. These items turn "good" into "undeniable".
Edit `src/data/profile.ts` (identity, lenses, skills, testimonials) and `src/content/projects/*.md` (one file per system).

## 1. Proof (highest impact)
- [ ] **Numbers per flagship project.** Add them to `metrics:` in the project's front matter, e.g.
  `metrics: [{ value: "120+", label: "health facilities" }, { value: "40k", label: "records synced / month" }]`.
  Useful numbers include users or officers, facilities, districts, records synced, releases, team size and uptime.
  Approximate is fine ("50+"); invented is not.
- [ ] **Screenshots**: 2–4 per flagship (MRDRS, PPDA CMS, HURIS, CBHI, NHOP Sales, OAG), at least 1600px wide, redacted where needed.
  Put them in `src/assets/projects/` and set `cover:` and `gallery:` in the project file.
  The current images are only 370px wide.
- [ ] **Testimonials**: 2–3 short quotes with name, title and permission (NWT director, a client contact, a teammate). Add them to `testimonials` in `profile.ts`.

## 2. Facts to confirm
- [ ] It's OK to name these clients publicly (NDA check with NWT): PPDA, UHRC, UHF, OAG, MWE, MoES, MoPS, AHPC, UMDPC, NHOP, ZPPA, Wajibu.
- [ ] Full names I assumed:
  - UHF = Uganda Healthcare Federation
  - TMIS = Teacher Management Information System
  - HURIS = Human Rights Information System
- [ ] The "12 institutions" count, and "6 systems I lead or have led": PPDA CMS, HURIS, CBHI, NHOP Sales, plus lead maintenance on MRDRS and OAG.
- [ ] Your BSc final-year project title, and your MSc research topic (for the AI/Data lens).
- [ ] Any certifications, awards, hackathons or talks.
- [ ] **HealthHub (2024)**: the health app with AI-powered search (Health_AI: Flask, LangChain, Mixtral via Groq). Who was the client, and did you write the Health_AI service itself or only integrate it in the app? It is mentioned on the Data & AI focus; it could get its own case study.
- [ ] **NESIS**: confirm the open-source contribution can be listed (2 merged PRs to ametnes/nesis, May–June 2024).
- [x] Makerere collaborations (`vital-monitoring.md`): BSc final-year project, 2023 (dissertation hdl.handle.net/20.500.12281/17845).

## 3. Photo
- [ ] A recent high-resolution portrait (warm natural light, head and shoulders, plus one wider shot).
  Replace `src/assets/me/portrait.jpg`; the current one is 500px wide.

## 4. Accounts (you do these)
- [ ] **Contact form**: get a free access key at web3forms.com (sign up with your email) and paste it into `web3formsKey` in `profile.ts`. Until then the form opens the visitor's email app.
- [ ] **GitHub Pages**: when you're ready to switch, go to repo Settings → Pages → Source and choose **GitHub Actions**.
- [ ] Optional: GoatCounter for privacy-friendly visitor stats.
