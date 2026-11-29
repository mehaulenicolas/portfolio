/* =====================================================================
   PORTFOLIO BTS SIO SLAM — Script
   Contenu :
     1. Données (parcours, compétences, projets)
     2. Injection dans le DOM
     3. Navigation (menu mobile, scroll actif, navbar au scroll)
     4. Filtres de projets
     5. Formulaire de contact
     6. Animations au scroll (reveal)
     7. Année du footer
   Vanilla JS — aucune dépendance externe.
   ===================================================================== */

"use strict";

/* 1. DONNÉES -------------------------------------------------------- */

// Parcours : diplômes et stages, du plus récent au plus ancien.
const parcours = [
  {
    date: "2025 — 2026",
    titre: "BTS SIO — option SLAM",
    org: "Lycée [Nom], [Ville]",
    desc: "Spécialisation Solutions Logicielles et Applications Métier : conception, développement, tests et maintenance d'applications.",
    tag: "Diplôme en cours",
  },
  {
    date: "Été 2025",
    titre: "Stage développeur·euse web",
    org: "[Entreprise], [Ville]",
    desc: "Développement d'une interface d'administration interne en PHP/MySQL et intégration de maquettes responsive.",
    tag: "Stage — 6 semaines",
  },
  {
    date: "2024 — 2025",
    titre: "BTS SIO — 1ère année (SIO)",
    org: "Lycée [Nom], [Ville]",
    desc: "Bases du développement, algorithmique, bases de données, environnements de travail et bonnes pratiques de versionning.",
    tag: "Formation",
  },
  {
    date: "2024",
    titre: "Baccalauréat — [Spécialité]",
    org: "[Lycée], [Ville]",
    desc: "Obtention du baccalauréat avec spécialités en lien avec les sciences et technologies numériques.",
    tag: "Diplôme",
  },
];

// Compétences classées par catégories.
const competences = [
  {
    categorie: "Développement Web",
    icon: "web",
    badges: ["HTML5", "CSS3", "JavaScript", "PHP", "Bootstrap"],
  },
  {
    categorie: "Développement Applicatif",
    icon: "app",
    badges: ["Java", "C#", ".NET", "Python", "UML"],
  },
  {
    categorie: "Bases de données",
    icon: "db",
    badges: ["SQL", "MySQL", "PostgreSQL", "Merise", "Schémas ER"],
  },
  {
    categorie: "Outils & Gestion de projet",
    icon: "tools",
    badges: ["Git", "GitHub", "Trello", "Agile / Scrum", "VS Code"],
  },
];

// Projets (AP & stages). `techs` sert aussi au filtrage.
const projets = [
  {
    titre: "Site e-commerce — AP",
    desc: "Boutique en ligne avec panier, gestion de produits et back-office d'administration. Projet d'Atelier Professionnel.",
    techs: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/votre-pseudo/ecommerce-ap",
    accent: "135deg, #c8794e, #a85f38",
    label: "E-COM",
  },
  {
    titre: "Application de gestion — Stage",
    desc: "Outil interne de suivi des demandes clients avec tableau de bord, export CSV et gestion des utilisateurs.",
    techs: ["C#", ".NET", "SQL", "UML"],
    github: "https://github.com/votre-pseudo/gestion-stage",
    accent: "135deg, #b56a3c, #8c4f2d",
    label: "GESTION",
  },
  {
    titre: "Portfolio — Site personnel",
    desc: "Ce même site : one-page responsive en HTML/CSS/JS vanilla, avec navigation fluide et animations légères.",
    techs: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/votre-pseudo/portfolio",
    accent: "135deg, #c8794e, #b56a3c",
    label: "PORTFOLIO",
  },
  {
    titre: "Gestion de bibliothèque — AP",
    desc: "Application Java de gestion d'une bibliothèque : emprunts, retours, recherche d'ouvrages et statistiques.",
    techs: ["Java", "SQL", "UML", "MySQL"],
    github: "https://github.com/votre-pseudo/bibliotheque-ap",
    accent: "135deg, #a85f38, #8c4f2d",
    label: "BIBLIO",
  },
  {
    titre: "API REST — Mini-réseau social",
    desc: "API REST en Node.js/Express : authentification, publications, likes et fil de feed. Documentation incluse.",
    techs: ["JavaScript", "Node.js", "SQL", "PostgreSQL"],
    github: "https://github.com/votre-pseudo/api-social",
    accent: "135deg, #c8794e, #b56a3c",
    label: "API",
  },
  {
    titre: "Tableau de bord — Veille",
    desc: "Mini dashboard qui agrège les tendances GitHub via leur API publique et affiche les dépôts émergents.",
    techs: ["JavaScript", "HTML", "CSS", "Node.js"],
    github: "https://github.com/votre-pseudo/dashboard-veille",
    accent: "135deg, #b56a3c, #c8794e",
    label: "DASH",
  },
];

/* 2. INJECTION DANS LE DOM ----------------------------------------- */

// Icônes SVG inline pour les cartes de compétences.
const icons = {
  web: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M2 8h20M6 21h12M12 18v3"/></svg>',
  app: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="5" x2="10" y2="19"/></svg>',
  db: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
  tools: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 1 5.3 5.3l-9.8 9.8-5.3-5.3 9.8-9.8Z"/><path d="M13 8 9 12"/></svg>',
};

// GitHub icon (réutilisé pour les cartes de projets).
const githubIcon =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 .5A11.5 11.5 0 0 0 .5 12 11.5 11.5 0 0 0 8.6 23c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>';

// Rendu de la timeline.
function renderParcours() {
  const list = document.getElementById("timeline");
  if (!list) return;
  list.innerHTML = parcours
    .map(
      (p) => `
      <li class="tl-item reveal">
        <span class="tl-dot" aria-hidden="true"></span>
        <div class="tl-card">
          <span class="tl-date">${p.date}</span>
          <h3 class="tl-title">${p.titre}</h3>
          <p class="tl-org">${p.org}</p>
          <p class="tl-desc">${p.desc}</p>
          <span class="tl-tag">${p.tag}</span>
        </div>
      </li>`
    )
    .join("");
}

// Rendu des cartes de compétences.
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = competences
    .map(
      (c) => `
      <article class="skill-card reveal">
        <div class="skill-icon">${icons[c.icon] || ""}</div>
        <h3>${c.categorie}</h3>
        <div class="badges">
          ${c.badges.map((b) => `<span class="badge">${b}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

// Rendu des cartes de projets + génération des filtres.
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const filters = document.getElementById("projectFilters");
  if (!grid || !filters) return;

  // Calcule la liste unique de technologies pour les filtres.
  const allTechs = [...new Set(projets.flatMap((p) => p.techs))].sort();

  // Boutons de filtre (dont "Tous").
  filters.innerHTML =
    `<button class="filter-btn active" data-filter="all">Tous</button>` +
    allTechs
      .map((t) => `<button class="filter-btn" data-filter="${t}">${t}</button>`)
      .join("");

  // Cartes de projets.
  grid.innerHTML = projets
    .map(
      (p, i) => `
      <article class="project-card reveal" data-techs="${p.techs.join(",")}"
               data-delay="${i % 3}" style="animation-delay:${(i % 3) * 0.08}s">
        <div class="project-thumb" style="background:linear-gradient(${p.accent})">
          <span class="thumb-label">${p.label}</span>
        </div>
        <div class="project-body">
          <h3>${p.titre}</h3>
          <p>${p.desc}</p>
          <div class="project-tags">
            ${p.techs.map((t) => `<span class="badge">${t}</span>`).join("")}
          </div>
          <a class="project-link" href="${p.github}" target="_blank" rel="noopener">
            ${githubIcon} Voir le code
          </a>
        </div>
      </article>`
    )
    .join("");

  setupProjectFilters();
}

/* 3. NAVIGATION ----------------------------------------------------- */

// Menu mobile (burger).
function setupNavToggle() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  });

  // Ferme le menu après un clic sur un lien (mobile).
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// Ombre/bordure de la navbar au scroll + lien actif selon la section visible.
function setupScrollNav() {
  const navbar = document.getElementById("navbar");
  const links = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 12);

    // Met en évidence le lien de la section actuellement visible.
    const pos = window.scrollY + 120;
    let currentId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.offsetTop <= pos) currentId = sec.id;
    }
    links.forEach((a) =>
      a.classList.toggle(
        "active",
        a.getAttribute("href") === `#${currentId}`
      )
    );
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 4. FILTRES DE PROJETS -------------------------------------------- */

function setupProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const techs = (card.dataset.techs || "").split(",");
        const show = filter === "all" || techs.includes(filter);
        card.classList.toggle("hide", !show);
      });
    });
  });
}

/* 5. FORMULAIRE DE CONTACT ----------------------------------------- */

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.className = "form-feedback";
    feedback.textContent = "";

    const name = form.name;
    const email = form.email;
    const message = form.message;

    let valid = true;
    [name, email, message].forEach((f) => {
      const ok = f.value.trim().length > 0;
      f.closest(".field").classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });

    // Validation sommaire de l'email.
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    email.closest(".field").classList.toggle("invalid", !emailOk);
    if (!emailOk) valid = false;

    if (!valid) {
      feedback.classList.add("err");
      feedback.textContent = "Merci de remplir tous les champs correctement.";
      return;
    }

    // Pas de backend : on simule l'envoi.
    feedback.classList.add("ok");
    feedback.textContent = "Merci ! Votre message a été envoyé. Je vous répondrai bientôt.";
    form.reset();
  });
}

/* 6. ANIMATIONS AU SCROLL (reveal) --------------------------------- */

function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || els.length === 0) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* 7. INIT ---------------------------------------------------------- */

function init() {
  // Année courante dans le footer.
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderParcours();
  renderSkills();
  renderProjects();
  setupNavToggle();
  setupScrollNav();
  setupContactForm();
  // Reveal après injection dynamique.
  requestAnimationFrame(setupReveal);
}

document.addEventListener("DOMContentLoaded", init);
