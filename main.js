// Translations
const translations = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_projects: "Projects",
    nav_studyhub: "StudyHub",
    nav_contact: "Contact",
    hero_greeting: "Hi, my name is",
    hero_subtitle: "Data Scientist & AI Student.",
    hero_description: "I'm a final-year Engineering Student at <strong>Efrei Paris</strong>, specializing in Data Science & Artificial Intelligence. I'm looking for a 6-month end-of-studies internship starting March 2027.",
    hero_cta: "Check out my work",
    hero_contact: "Contact Me",
    about_title: "About Me",
    about_p1: "Hi! I'm Doryan, a final-year student-engineer at Efrei Paris with one foot in data, the other in AI, and a real fascination for everything that lives in between.",
    about_p2: "I like turning messy information into something that makes sense, whether it's through machine learning models, clever visualizations, or full data pipelines. My academic path revolves around modeling, analytics, and applied AI, but what drives me most is building things that actually solve problems.",
    about_p3: "I ranked <strong>first in my class</strong> in my 2nd and 3rd years. I'm certified in <strong>Azure AI</strong> and hold a <strong>TOEIC 950/990 (C1 level)</strong>.",
    about_tech: "Recently, I've been working with technologies like:",
    projects_title: "Some Things I've Built",
    project_sentia_desc: "Team project: on-device AI that detects falls and health issues in seniors living alone, combining a camera and a wristband.",
    project_fraud_desc: "Fraud detection on 1M bank account applications, comparing three models with drift and fairness audits.",
    project_convex_desc: "Team project: data-driven reweighting of the Human Freedom Index using convex optimization.",
    project_tgv_desc: "Interactive web tool to analyze SNCF TGV performance using open data. Features temporal analysis, dynamic filtering, and root cause identification of delays.",
    project_trashmap_desc: "Web tool for mapping and proactive detection of overflowing bins. Uses image analysis (CNN) to alert field teams before waste accumulates.",
    project_anssi_desc: "Automated analysis platform for ANSSI vulnerabilities. Extracts CVEs, enriches data via APIs (MITRE & EPSS), and produces consolidated datasets.",
    project_airline_desc: "Machine Learning project anticipating airline customer satisfaction from 100k+ reviews. KNN model achieved 92% accuracy.",
    nav_experience: "Experience",
    experience_title: "Experience",
    exp_gers_role: "Health Data Scientist Intern (RWD)",
    exp_gers_date: "November 2025 to April 2026, Boulogne-Billancourt",
    exp_gers_1: "Real-world studies in interventional cardiology and primary care",
    exp_gers_2: "Cohort building from medico-administrative data (SNDS, THIN, ICD-10, CCAM, ATC)",
    exp_gers_3: "Statistical and survival analyses (Kaplan-Meier, Cox, PS/IPTW), notebooks and client deliverables",
    exp_horizon_role: "President",
    exp_horizon_date: "May 2025 to present, Villejuif",
    exp_horizon_1: "Leading 100 volunteers who support students in their academic success",
    exp_horizon_2: "Set up a platform to share static and interactive learning resources",
    exp_horizon_3: "Managing internal and external communication (social media, posters, events)",
    contact_title: "Get In Touch",
    contact_text: "I'm looking for a 6-month end-of-studies internship in Data & AI starting March 2027. Whether you have an opportunity, a question or just want to say hi, my inbox is always open!",
    contact_cta: "Say Hello"
  },
  fr: {
    nav_home: "Accueil",
    nav_about: "À propos",
    nav_projects: "Projets",
    nav_studyhub: "StudyHub",
    nav_contact: "Contact",
    hero_greeting: "Salut, moi c'est",
    hero_subtitle: "Data Scientist & Étudiant en IA.",
    hero_description: "Je suis étudiant-ingénieur en dernière année à <strong>Efrei Paris</strong>, spécialisé en Data Science & Intelligence Artificielle. Je recherche un stage de fin d'études de 6 mois à partir de mars 2027.",
    hero_cta: "Voir mes travaux",
    hero_contact: "Me contacter",
    about_title: "À propos de moi",
    about_p1: "Salut ! Moi c'est Doryan, je suis étudiant-ingénieur en dernière année à l'Efrei Paris, avec un pied dans les données, l'autre dans l'IA, et une véritable fascination pour tout ce qui se trouve entre les deux.",
    about_p2: "J'aime transformer l'information brute en quelque chose qui a du sens, que ce soit via des modèles de machine learning, des visualisations intelligentes ou des pipelines de données complets. Mon parcours académique tourne autour de la modélisation, de l'analytique et de l'IA appliquée, mais ce qui me motive le plus, c'est de construire des choses qui résolvent vraiment des problèmes.",
    about_p3: "<strong>Major de promotion</strong> en 2e et 3e années, je suis certifié <strong>Azure AI</strong> et titulaire du <strong>TOEIC avec un score de 950/990 (niveau C1)</strong>.",
    about_tech: "Voici quelques technologies avec lesquelles j'ai travaillé récemment :",
    projects_title: "Quelques réalisations",
    project_sentia_desc: "Projet d'équipe : IA embarquée qui détecte les chutes et malaises des seniors seuls à domicile, avec une caméra et un bracelet.",
    project_fraud_desc: "Détection de fraude sur 1 M de demandes de compte bancaire : trois modèles comparés, avec audits de dérive et d'équité.",
    project_convex_desc: "Projet d'équipe : repondération du Human Freedom Index à partir des données, par optimisation convexe.",
    project_tgv_desc: "Outil web interactif pour analyser la performance des TGV SNCF à partir de données ouvertes. Analyse temporelle, filtrage dynamique et identification des causes de retards.",
    project_trashmap_desc: "Outil web de cartographie et de détection proactive des poubelles débordantes. Utilise l'analyse d'images (CNN) pour alerter les équipes de terrain avant accumulation.",
    project_anssi_desc: "Plateforme d'analyse automatisée des vulnérabilités ANSSI. Extrait les CVE, enrichit les données via API (MITRE & EPSS) et produit des jeux de données consolidés.",
    project_airline_desc: "Projet de Machine Learning anticipant la satisfaction des clients aériens à partir de plus de 100k avis. Le modèle KNN a atteint 92% de précision.",
    nav_experience: "Expérience",
    experience_title: "Expériences",
    exp_gers_role: "Stagiaire Data Scientist Santé (RWD)",
    exp_gers_date: "Novembre 2025 à avril 2026, Boulogne-Billancourt",
    exp_gers_1: "Études en vie réelle en cardiologie interventionnelle et en soins primaires",
    exp_gers_2: "Construction de cohortes à partir de données médico-administratives (SNDS, THIN, CIM-10, CCAM, ATC)",
    exp_gers_3: "Analyses statistiques et de survie (Kaplan-Meier, Cox, PS/IPTW), notebooks et livrables clients",
    exp_horizon_role: "Président",
    exp_horizon_date: "Mai 2025 à aujourd'hui, Villejuif",
    exp_horizon_1: "Coordination de 100 bénévoles qui accompagnent les étudiants dans leur réussite académique",
    exp_horizon_2: "Mise en place d'une plateforme de partage de ressources pédagogiques statiques et interactives",
    exp_horizon_3: "Gestion de la communication interne et externe (réseaux sociaux, affiches, événements)",
    contact_title: "Me contacter",
    contact_text: "Je recherche un stage de fin d'études de 6 mois en Data & IA à partir de mars 2027. Que vous ayez une opportunité, une question ou juste envie de dire bonjour, ma boîte de réception est toujours ouverte !",
    contact_cta: "Dire Bonjour"
  }
};

let currentLang = 'en';

// Typewriter effect for greeting
let typewriterTimer = null;
function runTypewriter(text) {
  const greetingEl = document.getElementById('hero-greeting-text');
  if (!greetingEl) return;

  if (typewriterTimer) clearInterval(typewriterTimer);
  greetingEl.textContent = '';

  let i = 0;
  typewriterTimer = setInterval(() => {
    if (i < text.length) {
      greetingEl.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typewriterTimer);
    }
  }, 45);
}

function updateContent(lang) {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (key === 'hero_greeting') return; // Handled by typewriter
    if (translations[lang] && translations[lang][key]) {
      element.innerHTML = translations[lang][key];
    }
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = lang === 'en' ? 'FR' : 'EN';
  }

  runTypewriter(translations[lang].hero_greeting);
}

const langToggle = document.getElementById('lang-toggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    updateContent(currentLang);
  });
}

// ReactBits Spotlight Card Effect
function initSpotlightCards() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// Scroll Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observerInstance) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observerInstance.unobserve(entry.target);
    }
  });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.section, .project-card, .about-content');
hiddenElements.forEach((el) => {
  el.classList.add('hidden');
  observer.observe(el);
});

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    if (navLinks.style.display === 'flex') {
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '80px';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.background = 'rgba(2, 12, 27, 0.95)';
      navLinks.style.padding = '2rem';
      navLinks.style.textAlign = 'center';
    } else {
      navLinks.style.display = '';
    }
  });
}

// Smooth Scroll for Anchor Links (handling fixed header)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      if (window.innerWidth <= 768 && navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
      }
    }
  });
});

// Startup
document.addEventListener('DOMContentLoaded', () => {
  runTypewriter(translations[currentLang].hero_greeting);
  initSpotlightCards();
});
