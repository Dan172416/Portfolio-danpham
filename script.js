/* ==========================================================================
   Thien Dan Pham, Portfolio scripts (vanilla JavaScript)
   Sections:
   0. Content you can edit: PROFILE, PROJECTS, ACHIEVEMENTS
   1. Helpers            5. Scroll reveal
   2. Navigation         6. Projects: render, filter, modal
   3. Typing effect      7. Achievements
   4. Particles          8. Contact form validation
   ========================================================================== */

/* ---------------------------------------------------------------------------
   BOOT: runs first so the loader and visibility safety nets work even if a
   later part of this file throws an error.
   --------------------------------------------------------------------------- */
const root = document.documentElement;
root.classList.remove("no-js");
root.classList.add("is-loading");

function finishLoading() {
  const loader = document.getElementById("loader");
  if (loader) loader.classList.add("done");
  root.classList.remove("is-loading");
  // Safety net: if the reveal observer never started, show everything
  setTimeout(() => {
    if (!window.__revealReady) {
      document.querySelectorAll(".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale")
        .forEach((el) => el.classList.add("visible"));
    }
  }, 1500);
}
// Keep the loader up briefly so it doesn't just flash, then fade it out
const loadStart = performance.now();
window.addEventListener("load", () => {
  setTimeout(finishLoading, Math.max(0, 700 - (performance.now() - loadStart)));
});

/* ---------------------------------------------------------------------------
   0. EDITABLE CONTENT
   --------------------------------------------------------------------------- */

/** Profile links. Leave a value empty ("") to hide that link everywhere. */
const PROFILE = {
  github: "https://github.com/Dan172416",
  linkedin: "", // TODO: paste your LinkedIn URL, e.g. "https://www.linkedin.com/in/your-name"
  email: "phamthiendan.3949@gmail.com",
};

/** Filter categories (keys match data-filter on the buttons). */
const CATEGORY_LABELS = {
  ai: "Artificial Intelligence",
  ml: "Machine Learning",
  data: "Data Science",
  web: "Web Development",
  uni: "University Project",
};

/**
 * Projects, all based on code in your workspace.
 * github: repository URL, or null if the repo is not public yet.
 * demo:   live demo URL, or null.
 */
const PROJECTS = [
  {
    id: "cifar10",
    title: "CIFAR-10 Image Classifier",
    categories: ["ai", "ml"],
    image: "assets/images/project-cifar10.svg",
    summary: "A PyTorch neural network trained to classify images into the 10 CIFAR-10 classes, with a separate inference script for new photos.",
    points: [
      "Fully connected network (3072 → 512 → 1024 → 256 → 10) built with torch.nn.",
      "Command-line training script with configurable arguments, DataLoader batching and checkpoint saving.",
      "Inference script that preprocesses any image with OpenCV and predicts its class (e.g. cat, frog).",
    ],
    tech: ["Python", "PyTorch", "torchvision", "OpenCV", "Scikit-learn"],
    github: null,
    demo: null,
  },
  {
    id: "animal-cnn",
    title: "Animal Image CNN",
    categories: ["ai"],
    image: "assets/images/project-cnn.svg",
    summary: "A custom convolutional neural network and dataset loader for classifying animal images.",
    status: "In progress",
    points: [
      "Five stacked convolutional blocks (Conv2d → BatchNorm → ReLU → Conv2d → ReLU → MaxPool), from 8 to 128 channels.",
      "Custom PyTorch Dataset class to load the animal image folders.",
    ],
    tech: ["Python", "PyTorch"],
    github: null,
    demo: null,
  },
  {
    id: "diabetes",
    title: "Diabetes Prediction: Classifier Comparison",
    categories: ["ml", "data"],
    image: "assets/images/project-diabetes.svg",
    summary: "Compared classic machine learning classifiers for predicting diabetes outcomes from medical measurements.",
    points: [
      "Cleaned the dataset, split train/test sets and standardised features with StandardScaler.",
      "Trained and compared Logistic Regression, SVM, KNN, Decision Tree and Random Forest models.",
      "Evaluated each model with precision, recall and F1-score using classification reports.",
    ],
    tech: ["Python", "pandas", "Scikit-learn"],
    github: null,
    demo: null,
  },
  {
    id: "house-price",
    title: "House Price Prediction Pipeline",
    categories: ["ml", "data"],
    image: "assets/images/project-house.svg",
    summary: "An end-to-end preprocessing and model-benchmarking pipeline for predicting house prices.",
    points: [
      "Handled missing values with SimpleImputer and encoded features with Ordinal and One-Hot encoders.",
      "Combined preprocessing steps with ColumnTransformer and Pipeline.",
      "Benchmarked many regression models at once with LazyPredict.",
    ],
    tech: ["Python", "pandas", "NumPy", "Scikit-learn", "LazyPredict", "Matplotlib"],
    github: null,
    demo: null,
  },
  {
    id: "hit140",
    title: "Football Match Outcome Regression",
    categories: ["data", "uni"],
    image: "assets/images/project-hit140.svg",
    summary: "HIT140 Foundations of Data Science group project at CDU, modelling match goal difference from eight numeric predictors.",
    points: [
      "OLS regression on 104 matches with HC3 robust standard errors.",
      "Repeated 5-fold cross-validation (3 repetitions) compared against a training-mean baseline.",
      "Diagnostics including VIF, influence analysis and sensitivity checks, with a reproducibility audit.",
    ],
    tech: ["Python", "pandas", "statsmodels", "SciPy", "Scikit-learn"],
    github: "https://github.com/NgocNganLe/Group-Project-Report---S226-HIT140-FOUNDATIONS-OF-DATA-SCIENCE",
    demo: null,
  },
  {
    id: "ecommerce",
    title: "Multi-Tenant E-commerce App",
    categories: ["web"],
    image: "assets/images/project-ecommerce.svg",
    summary: "A multi-tenant e-commerce web application built with Next.js, TypeScript and Tailwind CSS.",
    status: "In progress",
    points: [
      "Next.js App Router with React and TypeScript.",
      "UI built from shadcn/ui components styled with Tailwind CSS.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Dan172416/multitenant-ecommerce",
    demo: null,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    categories: ["web"],
    image: "assets/images/project-portfolio.svg",
    summary: "This responsive portfolio, built from scratch with semantic HTML, modern CSS and vanilla JavaScript.",
    points: [
      "Responsive layout with CSS Grid, Flexbox and CSS variables.",
      "Canvas particle background, typing effect, scroll-triggered animations and project filtering.",
      "Accessible navigation, a project details modal and client-side form validation.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: null,
    demo: null,
  },
];

/**
 * Achievements, certifications and awards.
 * Add entries here: { title, date, description, image (optional path) }.
 * Only list things you have actually completed.
 */
const ACHIEVEMENTS = [
  {
    title: "Bachelor of Accounting",
    date: "2025",
    description: "Completed undergraduate degree at the University of Greenwich.",
    image: null,
  },
];

/* ---------------------------------------------------------------------------
   1. HELPERS
   --------------------------------------------------------------------------- */
const $ = (sel, scope = document) => scope.querySelector(sel);
const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** True on devices with a real mouse; complex hover effects (tilt) only run here. */
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Escape text before inserting into HTML templates. */
const esc = (str = "") =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

$("#year").textContent = new Date().getFullYear();

/** Apply PROFILE links and hide any that are empty. */
(function applyProfileLinks() {
  $$("[data-profile]").forEach((link) => {
    const url = PROFILE[link.dataset.profile];
    if (url) {
      link.href = url;
      if (link.hasAttribute("data-profile-text")) link.textContent = url.replace(/^https?:\/\/(www\.)?/, "");
    } else {
      (link.closest("[data-profile-row]") || link.closest("li") || link).hidden = true;
    }
  });
})();

/* ---------------------------------------------------------------------------
   2. NAVIGATION: sticky header, active link, sliding indicator, mobile menu
   --------------------------------------------------------------------------- */
const header = $("#header");
const navMenu = $("#navMenu");
const navToggle = $("#navToggle");
const navLinks = $$(".nav-link");
const indicator = $(".nav-indicator");
const backToTop = $("#backToTop");
const progressBar = $("#scrollProgress");
const ringFill = $("#ringFill");
const RING_LENGTH = 2 * Math.PI * 22; // circumference of the back-to-top ring
const navSections = navLinks.map((l) => $(l.getAttribute("href")));

function moveIndicator(link) {
  if (!link || !indicator) return;
  indicator.style.width = `${link.offsetWidth - 30}px`;
  indicator.style.transform = `translateX(${link.offsetLeft + 15}px)`;
}

function setActiveLink(id) {
  navLinks.forEach((l) => {
    const active = l.getAttribute("href") === `#${id}`;
    l.classList.toggle("active", active);
    if (active) {
      l.setAttribute("aria-current", "true");
      moveIndicator(l);
    } else {
      l.removeAttribute("aria-current");
    }
  });
}

/** Highlight the last nav section whose top has passed the header. */
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 20);
  backToTop.classList.toggle("show", y > window.innerHeight * 0.8);

  // Scroll progress (top bar + ring on the back-to-top button); transforms only
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(y / max, 1) : 0;
  progressBar.style.transform = `scaleX(${progress})`;
  ringFill.style.strokeDashoffset = RING_LENGTH * (1 - progress);

  const offset = y + window.innerHeight * 0.35;
  let current = navSections[0].id;
  navSections.forEach((s) => { if (s.offsetTop <= offset) current = s.id; });
  // At the very bottom, the last section (Contact) is active
  if (window.innerHeight + y >= document.body.scrollHeight - 4) current = navSections[navSections.length - 1].id;
  setActiveLink(current);
}

let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    requestAnimationFrame(() => { onScroll(); scrollTicking = false; });
    scrollTicking = true;
  }
}, { passive: true });
window.addEventListener("resize", () => moveIndicator($(".nav-link.active")));
window.addEventListener("load", onScroll);
onScroll();

function closeMenu() {
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
}
navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
navLinks.forEach((l) => l.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

/* ---------------------------------------------------------------------------
   3. HERO: name split into letters for a staggered entrance, then typing effect
   --------------------------------------------------------------------------- */
(function splitHeroTitle() {
  const title = $("#heroTitle");
  if (!title || reducedMotion) return;
  const text = title.textContent.trim();
  title.setAttribute("aria-label", text); // screen readers read the full name
  let c = 0;
  title.innerHTML = text.split(" ").map((word) =>
    `<span class="word" aria-hidden="true">${[...word].map((ch) => `<span class="char" style="--c:${c++}">${esc(ch)}</span>`).join("")}</span>`
  ).join(" ");
})();

(function typingEffect() {
  const el = $("#typed");
  const roles = [
    "Artificial Intelligence Student",
    "Aspiring AI Engineer",
    "Python Developer",
    "Machine Learning Enthusiast",
  ];
  if (reducedMotion) { el.textContent = roles[0]; return; }

  let roleIndex = 0, charIndex = 0, deleting = false;
  function tick() {
    const word = roles[roleIndex];
    el.textContent = word.slice(0, charIndex);
    if (!deleting && charIndex < word.length) { charIndex++; return setTimeout(tick, 75); }
    if (!deleting) { deleting = true; return setTimeout(tick, 1800); }
    if (charIndex > 0) { charIndex--; return setTimeout(tick, 35); }
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(tick, 350);
  }
  el.textContent = "";
  tick();
})();

/* ---------------------------------------------------------------------------
   4. PARTICLE BACKGROUND (canvas, paused when the hero is off-screen)
   --------------------------------------------------------------------------- */
(function particles() {
  const canvas = $("#particles");
  const ctx = canvas.getContext("2d");
  const hero = $("#home");
  const ACCENT = "46, 232, 138";
  const LINK_DIST = 130;
  const REPEL_RADIUS = 120;
  let width, height, points = [], running = false, frame;
  const mouse = { x: null, y: null };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.offsetWidth;
    height = hero.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Particle count scales with screen area (fewer on phones)
    const count = Math.min(90, Math.floor((width * height) / 16000));
    points = Array.from({ length: count }, () => {
      const vx = (Math.random() - 0.5) * 0.35, vy = (Math.random() - 0.5) * 0.35;
      // bvx/bvy = base drift velocity the particle returns to after being pushed
      return { x: Math.random() * width, y: Math.random() * height, vx, vy, bvx: vx, bvy: vy, r: Math.random() * 1.6 + 0.6 };
    });
    if (!running) draw(); // draw a static frame when paused or reduced motion
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (running) {
        // Gentle push away from the cursor, then ease back to drifting speed
        if (mouse.x !== null) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < REPEL_RADIUS && dist > 0) {
            const force = (1 - dist / REPEL_RADIUS) * 0.6;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }
        p.vx += (p.bvx - p.vx) * 0.04;
        p.vy += (p.bvy - p.vy) * 0.04;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) { p.vx *= -1; p.bvx *= -1; p.x = Math.max(0, Math.min(width, p.x)); }
        if (p.y < 0 || p.y > height) { p.vy *= -1; p.bvy *= -1; p.y = Math.max(0, Math.min(height, p.y)); }
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT}, 0.6)`;
      ctx.fill();

      for (let j = i + 1; j < points.length; j++) {
        const q = points[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < LINK_DIST) {
          ctx.strokeStyle = `rgba(${ACCENT}, ${0.14 * (1 - d / LINK_DIST)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      if (mouse.x !== null) {
        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (d < LINK_DIST * 1.4) {
          ctx.strokeStyle = `rgba(${ACCENT}, ${0.3 * (1 - d / (LINK_DIST * 1.4))})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
    }
    if (running) frame = requestAnimationFrame(draw);
  }

  function start() { if (!running && !reducedMotion) { running = true; draw(); } }
  function stop() { running = false; cancelAnimationFrame(frame); }

  hero.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
    if (finePointer && !reducedMotion) {
      hero.style.setProperty("--hero-x", `${mouse.x}px`);
      hero.style.setProperty("--hero-y", `${mouse.y}px`);
      hero.classList.add("pointer-active");
    }
  });
  hero.addEventListener("mouseleave", () => {
    mouse.x = mouse.y = null;
    hero.classList.remove("pointer-active");
  });

  let resizeTimer;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });

  new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(hero);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  resize();
})();

/* ---------------------------------------------------------------------------
   5. SCROLL-TRIGGERED REVEAL
   --------------------------------------------------------------------------- */
const REVEAL_SELECTOR = ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale";
const STAGGER_MS = 110;

const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("visible");
    obs.unobserve(el);
    // Drop the stagger delay once the entrance has finished so hovers react instantly
    const delay = parseFloat(el.style.transitionDelay) || 0;
    setTimeout(() => { el.style.transitionDelay = ""; }, delay + 950);
    el.dispatchEvent(new CustomEvent("revealed"));
  });
}, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

/** Give each reveal item inside a [data-stagger] group an increasing delay. */
function applyStagger(scope = document) {
  $$("[data-stagger]", scope).forEach((group) => {
    $$(REVEAL_SELECTOR, group).forEach((el, i) => {
      if (!el.classList.contains("visible")) el.style.transitionDelay = `${i * STAGGER_MS}ms`;
    });
  });
}

function observeReveal(scope = document) {
  if (reducedMotion) { $$(REVEAL_SELECTOR, scope).forEach((el) => el.classList.add("visible")); return; }
  applyStagger(scope);
  $$(REVEAL_SELECTOR, scope).forEach((el) => {
    if (!el.classList.contains("visible")) revealObserver.observe(el);
  });
}

/* ---------------------------------------------------------------------------
   6. PROJECTS: render cards, filter, details modal
   --------------------------------------------------------------------------- */
const grid = $("#projectsGrid");

function projectCard(p, index) {
  const cats = p.categories.map((c) => CATEGORY_LABELS[c]).join(" · ");
  // Outer <article> handles reveal + filtering; inner .project-tilt handles the 3D hover
  return `
    <article class="project-card reveal-scale" data-categories="${p.categories.join(" ")}" style="transition-delay:${(index % 3) * STAGGER_MS}ms">
     <div class="project-tilt">
      <div class="project-thumb">
        <img src="${esc(p.image)}" alt="${esc(p.title)} thumbnail" loading="lazy" width="640" height="400">
        ${p.status ? `<span class="project-status">${esc(p.status)}</span>` : ""}
        <div class="thumb-overlay">
          <button class="thumb-btn" data-open="${esc(p.id)}" aria-label="View details: ${esc(p.title)}" tabindex="-1">${icon("i-external")}</button>
          ${p.github ? `<a class="thumb-btn" href="${esc(p.github)}" target="_blank" rel="noopener" aria-label="${esc(p.title)} on GitHub" tabindex="-1">${icon("i-github")}</a>` : ""}
        </div>
      </div>
      <div class="project-body">
        <p class="project-cat">${esc(cats)}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <ul class="tech">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <div class="project-actions">
          <button class="btn btn-primary" data-open="${esc(p.id)}">${icon("i-external")}View Project</button>
          ${p.github ? `<a class="btn btn-outline" href="${esc(p.github)}" target="_blank" rel="noopener">${icon("i-github")}GitHub</a>` : ""}
        </div>
      </div>
     </div>
    </article>`;
}

grid.innerHTML = PROJECTS.map(projectCard).join("");
observeReveal(grid);

// Animated filtering: matching-out cards fade/scale away, then matches animate in (staggered)
let filterRun = 0;
$$(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("active")) return;
    $$(".filter").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    const filter = btn.dataset.filter;
    const run = ++filterRun; // ignore stale timeouts if the user clicks quickly
    const cards = $$(".project-card", grid);
    const shown = cards.filter((c) => !c.classList.contains("is-hidden"));
    shown.forEach((c) => c.classList.add("is-leaving"));

    setTimeout(() => {
      if (run !== filterRun) return;
      let n = 0;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.categories.split(" ").includes(filter);
        card.classList.remove("is-leaving", "is-entering");
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("visible");
          card.style.transitionDelay = "";
          card.style.setProperty("--fi", n++);
          void card.offsetWidth; // restart the entry animation
          card.classList.add("is-entering");
        }
      });
    }, reducedMotion || !shown.length ? 0 : 280);
  });
});

// 3D tilt + cursor spotlight (mouse devices only, skipped for reduced motion)
if (finePointer && !reducedMotion) {
  const MAX_TILT = 7; // degrees
  grid.addEventListener("pointermove", (e) => {
    const tilt = e.target.closest(".project-tilt");
    if (!tilt) return;
    const r = tilt.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;   // 0 → 1
    const py = (e.clientY - r.top) / r.height;   // 0 → 1
    tilt.classList.add("tilting");
    tilt.style.setProperty("--ry", `${(px - 0.5) * MAX_TILT * 2}deg`);
    tilt.style.setProperty("--rx", `${(0.5 - py) * MAX_TILT * 2}deg`);
    tilt.style.setProperty("--mx", `${px * 100}%`);
    tilt.style.setProperty("--my", `${py * 100}%`);
  });
  grid.addEventListener("pointerout", (e) => {
    const tilt = e.target.closest(".project-tilt");
    if (!tilt || tilt.contains(e.relatedTarget)) return;
    tilt.classList.remove("tilting");
    tilt.style.setProperty("--rx", "0deg");
    tilt.style.setProperty("--ry", "0deg");
  });
}

// Modal
const modal = $("#projectModal");
let lastFocused = null;

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  $("#modalImg").src = p.image;
  $("#modalImg").alt = `${p.title} preview`;
  $("#modalCat").textContent = p.categories.map((c) => CATEGORY_LABELS[c]).join(" · ") + (p.status ? ` · ${p.status}` : "");
  $("#modalTitle").textContent = p.title;
  $("#modalDesc").textContent = p.summary;
  $("#modalPoints").innerHTML = p.points.map((pt) => `<li>${esc(pt)}</li>`).join("");
  $("#modalTech").innerHTML = p.tech.map((t) => `<li>${esc(t)}</li>`).join("");

  const actions = [];
  if (p.demo) actions.push(`<a class="btn btn-primary" href="${esc(p.demo)}" target="_blank" rel="noopener">${icon("i-external")}Live Demo</a>`);
  if (p.github) actions.push(`<a class="btn btn-outline" href="${esc(p.github)}" target="_blank" rel="noopener">${icon("i-github")}View on GitHub</a>`);
  if (!actions.length) actions.push(`<p class="modal-note">The source code for this project isn't public yet. Ask me about it.</p>`);
  $("#modalActions").innerHTML = actions.join("");

  lastFocused = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("no-scroll");
  $(".modal-close", modal).focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open]");
  if (btn) openModal(btn.dataset.open);
});
modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  // Keep keyboard focus inside the modal
  if (e.key === "Tab") {
    const focusable = $$("a[href], button", modal).filter((el) => el.offsetParent !== null);
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------------------------------------------------------------------------
   7. ACHIEVEMENTS
   --------------------------------------------------------------------------- */
(function renderAchievements() {
  const wrap = $("#achievementsGrid");
  const cards = ACHIEVEMENTS.map((a, i) => `
    <article class="achievement reveal-up" style="transition-delay:${i * STAGGER_MS}ms">
      ${icon("i-award")}
      <div>
        <h3>${esc(a.title)}</h3>
        <p class="achievement-date">${esc(a.date)}</p>
        <p>${esc(a.description)}</p>
        ${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">` : ""}
      </div>
    </article>`);

  // A clearly labelled placeholder, not a made-up achievement
  cards.push(`
    <article class="achievement placeholder reveal-up" style="transition-delay:${ACHIEVEMENTS.length * STAGGER_MS}ms">
      ${icon("i-plus")}
      <div>
        <h3>More on the way</h3>
        <p>Certifications, competitions and awards will be added here as I complete them.</p>
      </div>
    </article>`);

  wrap.innerHTML = cards.join("");
  observeReveal(wrap);
})();

/* ---------------------------------------------------------------------------
   7b. ANIMATED COUNTERS (About). Values come from the HTML or from PROJECTS.
   --------------------------------------------------------------------------- */
const techCount = new Set(PROJECTS.flatMap((p) => p.tech)).size;

(function counters() {
  const sources = { projects: PROJECTS.length, tech: techCount };
  $$(".counter").forEach((el) => {
    const target = el.dataset.source ? sources[el.dataset.source] : parseInt(el.dataset.count, 10);
    if (!Number.isFinite(target)) return;
    el.textContent = target; // correct final value even before animating
    const holder = el.closest(REVEAL_SELECTOR) || el;
    if (reducedMotion) return;
    el.textContent = "0";
    holder.addEventListener("revealed", () => {
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        el.textContent = Math.round(target * eased);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { once: true });
  });
})();

/* ---------------------------------------------------------------------------
   7c. SKILL USAGE BARS: share of projects that use each tool (from PROJECTS)
   --------------------------------------------------------------------------- */
(function usageBars() {
  const wrap = $("#skillUsage");
  const list = $("#usageList");
  if (!wrap || !list) return;
  const counts = {};
  PROJECTS.forEach((p) => p.tech.forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const total = PROJECTS.length;
  list.innerHTML = top.map(([name, n]) => `
    <li>
      <div class="usage-head"><strong>${esc(name)}</strong><span>${n} of ${total} projects</span></div>
      <div class="usage-bar" role="img" aria-label="${esc(name)}: used in ${n} of ${total} projects"><i style="--w:${(n / total).toFixed(3)}"></i></div>
    </li>`).join("");
  wrap.hidden = false;
})();

/* ---------------------------------------------------------------------------
   7d. BUTTON RIPPLE (click micro-interaction)
   --------------------------------------------------------------------------- */
if (!reducedMotion) {
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    btn.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  });
}

/* ---------------------------------------------------------------------------
   7e. SECTION TRANSITIONS
   - .in-view on each section triggers its divider line + glow (CSS).
   - Scroll-linked: each section's content fades/slides in as it enters the
     viewport and fades/shrinks slightly as it leaves; the hero fades and
     drifts up as you scroll away. Uses only opacity + transform, in rAF.
   --------------------------------------------------------------------------- */
(function sectionTransitions() {
  const sections = $$(".section");

  const viewObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); });
  }, { threshold: 0.08 });
  sections.forEach((s) => viewObserver.observe(s));

  if (reducedMotion) return;
  root.classList.add("js-sections");

  const heroContent = $(".hero-content");
  const heroCanvas = $("#particles");
  const items = sections.map((s) => ({ section: s, content: s.querySelector(":scope > .container") })).filter((i) => i.content);
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const small = () => window.innerWidth < 600; // gentler movement on phones

  function update() {
    ticking = false;
    const vh = window.innerHeight;
    const dist = small() ? 0.5 : 1; // movement multiplier

    // Hero: fade out, drift up and shrink a touch as you scroll past it
    const hp = clamp(window.scrollY / (vh * 0.8));
    if (heroContent) {
      heroContent.style.opacity = (1 - hp).toFixed(3);
      heroContent.style.transform = hp ? `translate3d(0, ${-70 * hp * dist}px, 0) scale(${1 - 0.05 * hp})` : "";
    }
    if (heroCanvas) heroCanvas.style.opacity = (1 - 0.75 * hp).toFixed(3);

    items.forEach(({ section, content }) => {
      const r = section.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return; // off-screen: leave as is

      // enter: 0 when the section's top is at the bottom edge → 1 at 55% up the screen
      const enter = clamp((vh - r.top) / (vh * 0.45));
      // exit: 1 until the section's bottom rises past 45% of the screen → 0 at the top
      const exit = clamp(r.bottom / (vh * 0.45));

      const opacity = 0.08 + 0.92 * easeOut(Math.min(enter, exit));
      let transform = "";
      if (enter < 1) transform = `translate3d(0, ${(1 - easeOut(enter)) * 60 * dist}px, 0)`;
      else if (exit < 1) transform = `translate3d(0, ${-(1 - exit) * 40 * dist}px, 0) scale(${0.96 + 0.04 * exit})`;

      content.style.opacity = opacity >= 0.995 ? "" : opacity.toFixed(3);
      content.style.transform = transform;
    });
  }

  let ticking = false;
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  update();
})();

observeReveal();
window.__revealReady = true;

// Draw each resume timeline once it comes into view.
if (reducedMotion) {
  $$(".timeline").forEach((line) => line.classList.add("line-visible"));
} else {
  const timelineObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("line-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  $$(".timeline").forEach((line) => timelineObserver.observe(line));
}

// Keep the skill card glow under the pointer without moving its content.
if (finePointer && !reducedMotion) {
  const skillsGrid = $(".skills-grid");
  skillsGrid.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".skill-group");
    if (!card || !skillsGrid.contains(card)) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  });
}

/* ---------------------------------------------------------------------------
   8. CONTACT FORM: client-side validation, then opens the email app
   (No backend is connected, so the page never claims the message was sent.)
   --------------------------------------------------------------------------- */
(function contactForm() {
  const form = $("#contactForm");
  const note = $("#formNote");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: (v) => (v.length >= 2 ? "" : "Please enter your name (at least 2 characters)."),
    email: (v) => (EMAIL_RE.test(v) ? "" : "Please enter a valid email address."),
    subject: (v) => (v.length >= 3 ? "" : "Please enter a subject (at least 3 characters)."),
    message: (v) => (v.length >= 10 ? "" : "Please write a message (at least 10 characters)."),
  };

  function validate(input) {
    const msg = rules[input.name](input.value.trim());
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!msg);
    $(".error", field).textContent = msg;
    input.setAttribute("aria-invalid", String(!!msg));
    return !msg;
  }

  $$("input, textarea", form).forEach((input) => {
    input.addEventListener("blur", () => validate(input));
    input.addEventListener("input", () => { if (input.closest(".field").classList.contains("invalid")) validate(input); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = $$("input, textarea", form);
    const results = inputs.map(validate);
    if (results.includes(false)) {
      inputs[results.indexOf(false)].focus();
      note.classList.remove("ok");
      note.textContent = "Please fix the highlighted fields.";
      return;
    }
    const { name, email, subject, message } = Object.fromEntries(new FormData(form));
    const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
    note.classList.add("ok");
    note.textContent = "Your email app should now open with the message ready. Press send there to deliver it.";
  });
})();
