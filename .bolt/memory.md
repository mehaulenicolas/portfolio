# Project memory

## Product intent & audience

- Portfolio website for a student in BTS SIO (option SLAM) presenting themselves as an application developer.
- Audience: recruiters, companies for internships/alternance, and potential clients.
- Purpose: showcase training, skills, projects (AP & stages), tech watch, and provide contact + CV download.

## Brand personality & voice

- Modern, sober, and welcoming tone; professional yet warm.
- French language throughout the site content.
- Communicates passion for development and a clear career project.

## Visual design & UX direction

- Warm elegant palette: off-white/cream background, anthracite gray text, terracotta or copper accents.
- One-page layout with smooth in-page navigation.
- Hero: left side (name, title, tagline, CTA to projects, stage-search callout), right side (circular/rounded profile photo placeholder).
- Hero callout: small sober box right-aligned in hero text column on desktop, left-aligned on mobile; contains a terracotta "Recherche de stage" pill with a soft pulsing dot, followed by availability text.
- Vertical ergonomic timeline for parcours (diplomas + internships).
- Skill cards grouped by category (Web Dev, App Dev, Databases, Tools & Project Management) with visual badges.
- Filterable project grid (filter by technology); each card: image, description, tech badges, GitHub link.
- Tech-watch section: topic, collection tools, 3 summarized key articles.
- Contact form (JS-validated) + GitHub/LinkedIn links.
- Fixed top nav bar with scroll-spy active link; burger menu on mobile.
- Floating round "CV" button bottom-right to download `cv.pdf`.
- Scroll-triggered reveal animations; 100% responsive (mobile + desktop).
- Stock photos unavailable — elegant CSS/SVG placeholders used; profile photo is an SVG avatar to replace.

## Decisions, constraints & rationale

- Tech stack restricted to HTML5, CSS3, vanilla JavaScript only — no React, no TypeScript, no frameworks (explicit user requirement).
- Code organized in exactly three files: `index.html`, `style.css`, `script.js`.
- Project lives inside a Vite setup but uses plain static files; script tagged `type="module"` so Vite bundles cleanly without warnings (no actual imports used).
- Ready to host on GitHub Pages (static output).
- Build verified clean with no warnings.
- Hero callout specifies a 5-week internship search between April and May 2026 ("avril – mai 2026"); user originally said "mai – avril" which was reversed chronologically — corrected to "avril – mai".

## Open questions & assumptions

- Placeholder personal data ("Prénom Nom", GitHub/LinkedIn URLs, lycée name, stage company names, bracketed texts) must be replaced before publishing.
- User must supply their own profile photo and `cv.pdf` at project root.
- Project descriptions, skill lists, timeline entries, and tech-watch articles are seeded examples to be completed with real content.
- No backend specified — contact form is front-end validated only; deployment may need a form-handling service if real submissions are desired.
- Exact internship dates (April–May 2026) should be confirmed by the user in case the period differs.