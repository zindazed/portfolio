# zindazed.com

Personal portfolio and CV for Zindazed Kasauli. It is built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `master`.

## Run it
```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # site + CV PDFs + social card into dist/
```
The PDF step uses an installed Microsoft Edge (Windows) or Chrome (CI) via `playwright-core`; nothing extra is downloaded.

## Where things live
| What | File |
|---|---|
| Name, contact, recruiter lenses, skills, education, testimonials | `src/data/profile.ts` |
| One file per system (front matter + case-study text) | `src/content/projects/*.md` |
| Homepage sections | `src/components/` |
| Designed CV (2 pages) / ATS CVs (one per lens) | `src/pages/cv/index.astro`, `src/pages/cv/ats/[lens].astro` |
| PDF + social card generation | `scripts/build-pdfs.mjs` |
| Deploy | `.github/workflows/deploy.yml` (custom domain kept via `public/CNAME`) |

## Recruiter links
Each lens tailors the headline, the order of projects and skills, and which ATS CV is offered:
- https://www.zindazed.com/?lens=govtech
- https://www.zindazed.com/?lens=lead
- https://www.zindazed.com/?lens=remote
- https://www.zindazed.com/?lens=ai

## Adding a project
Copy any file in `src/content/projects/`, change the front matter, and write the story under it. The map, work index, CVs and command palette all pick it up automatically.

See `CONTENT-NEEDED.md` for the material that will make it stronger.
