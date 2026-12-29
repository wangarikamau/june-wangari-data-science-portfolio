# June Wangari Kamau — Data Science & ML Portfolio

A responsive, accessible portfolio site built with React, TypeScript, Vite and Tailwind CSS. It presents selected machine learning, ML engineering, data science, analytics and data engineering work with repository-linked case studies and explicit evidence/limitation notes.

**Last reviewed:** 28 December 2026

## Screenshots

![Home page preview](docs/preview-home.jpg)

![Project index preview](docs/preview-projects.jpg)

## Live URL

Pending Netlify deployment. Once deployed, the URL will be published here and in the final handoff.

## What this site demonstrates

- End-to-end ML work: data preparation, model training, evaluation with appropriate metrics for imbalanced data, model registration and an application interface.
- ML engineering: FastAPI, Pydantic validation, MLflow model artifacts, Streamlit, Docker and Docker Compose, plus API tests.
- Data engineering and quality: validation rules, completeness/reporting metrics, missing-report detection, historical anomaly detection and audit-ready CSV outputs.
- Applied analytics: DHIS2 reporting, immunization retention, e-commerce SQL/BI, retail segmentation and healthcare operations dashboards.
- Honest communication: the site separates documented results from assumptions, identifies draft-state dashboard issues, and does not claim a public demo or deployment that the repositories do not provide.

## Project inventory

| Project | Category | Status | Primary evidence |
|---|---|---|---|
| Digital Payment Fraud Detection | Machine learning · ML engineering | Containerised locally; no public demo | README, FastAPI app, Streamlit app, Docker files, MLflow model bundle, pytest file |
| British Airways Booking Prediction | Machine learning | Simulation notebook; no deployment | Notebook, dataset, presentation file |
| Health Data Quality Monitor | Data engineering | CLI pipeline and outputs; no demo | `main.py`, `src/*`, notebook, generated CSV outputs |
| Diabetes Prediction | Machine learning | Notebook only; no deployment | Notebook, train/test/submission CSVs |
| Sierra Leone Health Reporting | Analytics & BI · Data engineering | Power BI dashboard draft; no public URL | README, `.pbix`, transformed CSV, screenshots, source scripts |
| Kenya Immunization Retention | Analytics & BI | Power BI dashboard draft; no public URL | README, `.pbix`, preview image |
| Olist Ecommerce Analysis | Analytics & BI · Data engineering | Analysis and dashboard; no public URL | `load_olist.py`, `analysis.sql`, `.pbix` |
| QVI Retail Customer Segmentation | Data science | Notebook analysis; no deployment | Notebook, README |
| Patient Admissions & Billing Analysis | Analytics & BI | Excel workbook and screenshots; no deployment | README, workbook, dataset, screenshots |
| Truck Fleet Operations | Data science | Notebook/analysis workbook; no deployment | README, notebook, report workbook, data files |
| Job Market Analysis | Data science | Notebook analysis; no deployment | Notebook, README, visualisations |
| Jumia Operations Analysis | Analytics & BI | Analysis and Tableau dashboard; no public URL | README, cleaned dataset, notebook, dashboard link |
| Restaurant Order Analysis | Data engineering | SQL scripts; no deployment | README, schema/population SQL, analysis SQL |
| Healthcare Dataset Cleaning & Visualization | Data science | Notebook analysis; no deployment | README, notebook, cleaned CSV |

Additional public repositories were reviewed during the audit but are not featured prominently because they are practice exercises, lower-signal dashboards, or lack enough documented implementation detail to justify a case study.

## Content and verification notes

- **Fraud project:** the README reports PR-AUC 0.9278, precision 0.9101, recall 0.7564, F1 0.8262 and a confusion matrix at a 0.95 threshold. The public repository does not include the training notebook. During audit, `tests/test_api.py` expects the decision string `"No flag"`, while `app.py` returns `"Not flagged by model"`. The site therefore does not repeat the README's 7/7 passing claim as a currently verified result; the test/contract mismatch is documented in the case study.
- **British Airways:** reported mean CV ROC-AUC 0.758 ± 0.005 and test ROC-AUC 0.767. The classification report shows minority-class precision 0.32, recall 0.63 and F1 0.42. The README leaves the top-three feature drivers as a placeholder, so the site does not assert a top-three list.
- **Diabetes:** reported validation accuracy 0.6818 and ROC-AUC 0.6295. The confusion matrix implies a majority-class baseline of about 0.6241, so the model is modestly above a majority-class guess but not a strong production classifier. The site states this plainly.
- **Sierra Leone and Kenya dashboards:** both are draft Power BI artifacts. The case studies document inconsistencies between narrative text and visible chart/table values rather than silently adopting them.
- **No CV file** was supplied in the provided sources. The site therefore does not include a CV download link.
- **No public demos** are claimed for projects whose repositories document local/containerised or notebook-only workflows.
- Contact email is the address published on the public portfolio/README; LinkedIn and GitHub are the public profile links.
- Certifications are limited to data science and machine-learning training from the public LinkedIn profile: Introduction to Data Science (Cisco, Apr 2025), Introduction to AI and Machine Learning (Google Cloud, Mar 2025), AI Career Essentials (ALX Kenya, Dec 2024), Cisco Data Analytics Essentials (Cisco Networking Academy, Dec 2024), Python for Data Science and Machine Learning (Safra Data, date not listed), Introduction to Machine Learning Operations (Microsoft Learn, Nov 2026), and the Pandas course (Kaggle, Jun 2025). Credly links are included where available; other credential URLs and exact dates were not provided, so they are not invented.

## Technology

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 3
- React Router
- Lucide React icons
- Self-hosted Fontource fonts (Inter and Newsreader)
- Netlify Forms for the contact form
- Netlify redirects/headers via `netlify.toml`

## Project structure

```text
.
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   └── images/
├── src/
│   ├── components/       Navbar, Footer, ProjectCard, ProjectVisual, CaseStudySection, ContactForm, Sections, etc.
│   ├── data/
│   │   └── projects.ts   Reusable project/case-study content; add a project here to extend the site.
│   ├── pages/            Home, project index, case study, 404
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── netlify.toml
├── tailwind.config.js
├── tsconfig*.json
├── vite.config.ts
└── README.md
```

## GitHub publication

1. Create a new public GitHub repository named `june-wangari-data-science-portfolio` under the `wangarikamau` account. Do not initialize it with a README or .gitignore if this folder already contains them.
2. From this project folder, run:

```bash
git remote add origin https://github.com/wangarikamau/june-wangari-data-science-portfolio.git
git push -u origin main
```

3. If the remote already exists, use `git remote set-url origin <repository-url>` before pushing.
4. Do not commit `node_modules/`, `dist/`, `.netlify/` or environment files. They are excluded by `.gitignore`.

## Local development

Requirements: Node.js 20+ (the build was tested with Node 22) and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Production build and preview

```bash
npm run build
npm run preview
```

`npm run build` runs the TypeScript project references and Vite production build. The output is written to `dist/`.

## Netlify deployment

Use Git-based continuous deployment:

1. Push this repository to a public GitHub repository named `june-wangari-data-science-portfolio` (or another name you choose).
2. In Netlify, choose **Add new site → Import an existing project**, connect GitHub, and select the repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Netlify reads `netlify.toml`, which sets the Node version, SPA redirect, asset caching and HTML revalidation.
6. Deploy, then verify the live URL, navigation, project filters, case-study routes, mobile layout and the contact form.

The site uses a client-side router, so `netlify.toml` includes a catch-all redirect to `/index.html` with status 200.

> After the first deploy, replace the canonical, `og:url` and absolute `og:image` URLs in `index.html` if Netlify assigns a different site name or you attach a custom domain, then push again.

### Contact form

The contact form is wired to Netlify Forms. `index.html` contains a hidden static `contact` form so Netlify can detect the form at build time; the React form submits the same fields to `/` with `form-name=contact` and a honeypot field. In a local `vite preview`, Netlify Forms is not active, so submitting correctly shows the fallback error message. On the deployed Netlify site, submissions should be accepted and delivered to the form notification/email settings.

### Updating the portfolio

1. Add or edit project content in `src/data/projects.ts`.
2. Add images to `public/images/` and reference them with a stable path such as `/images/my-project.webp`.
3. Run `npm run build` locally to catch TypeScript/build issues.
4. Commit and push. Netlify should build and deploy automatically.
5. Re-test the live URL and the affected case study.

To add a project with no case study, provide at least `title`, `shortDescription`, `description`, `problem`, `approach`, `categories`, `visual`, `imageAlt`, `technologies`, `status` and `repository`; the `caseStudy` array can be minimal. To add a full case study, include the problem, dataset, preparation, analysis, modelling, evaluation, implementation, deployment and limitations sections.

## Interactive details

- The skills panel turns every skill into a keyboard-accessible toggle and shows a “skill trace” of matching projects. Unknown or conceptual labels return a clear explanation instead of an empty result.
- The homepage projects section shows three featured projects plus a CTA to the full index; the remaining projects live on `/projects`.
- Project cards lift, zoom the visual, change the arrow and show focus rings; skill, certification and group cards lift on hover with reduced-motion fallbacks.
- Certifications are a fixed list of data-science/ML credentials, with credential links where a public URL exists.
- Project category filtering resets with an accessible status message and remounts the grid so the reveal animation plays for the new set.
- The case-study table of contents highlights the current section while scrolling, and a fixed scroll-progress bar tracks reading position.

## Accessibility and performance

- Semantic landmarks, labelled form controls, visible focus states and keyboard-accessible filters/menu.
- Responsive layouts tested at mobile and desktop widths; no horizontal overflow was detected.
- Reduced-motion support via `prefers-reduced-motion`.
- Self-hosted fonts, responsive WebP imagery and eagerly loaded project imagery in the production build.
- Production build: TypeScript check plus Vite build; assets are hashed and `netlify.toml` caches `/assets/*` immutably.

## QA performed

- Production build passes TypeScript and Vite.
- All 14 project routes were opened; each returns an H1 and has no broken images or horizontal overflow at desktop/mobile widths.
- Category filters return the expected counts (for example, Machine learning 3, Analytics & BI 5, Data engineering 4).
- The certification list shows 7 data-science/ML credentials; no non-data certifications are included.
- The homepage projects section shows 3 featured cards and a “See all 14 data science projects” CTA; `/projects` shows all 14 cards.
- The skill trace returns 10 projects for Python and correctly handles skill labels that are concepts rather than listed technologies.
- The case-study table of contents highlights the current section after a scroll event; the scroll progress bar tracks document position.
- The 404 route renders a recovery page.
- The contact form validates and shows the local-preview fallback; Netlify Forms delivery must be re-tested on the deployed URL.
- Local preview images load; broken-asset checks were run after scrolling/loading.

## Outstanding items / blockers

- GitHub repository creation and Netlify connection require secure account authorization. Do not paste tokens into chat; use OAuth/device login or a secure dashboard flow.
- No CV file was available, so no CV download is published.
- No public ML demo URL exists for the fraud project; the repository is containerised locally. Hosting a public demo would require separate API/frontend hosting and configuration.
- The fraud pytest/contract mismatch should be fixed in the source repository before the README's 7/7 claim is re-verified.
- The Sierra Leone and Kenya Power BI drafts need data/narrative reconciliation before operational use.

## Source note

Project content is derived from public GitHub repositories, the public portfolio site and the public LinkedIn profile. Where public information was incomplete or contradictory, the site says so rather than inventing details.
