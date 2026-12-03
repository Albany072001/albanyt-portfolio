/* =====================
   01. TOOLKIT DATA
=========================*/

const toolkitData = [
  {
    category: "languages",
    number: "01",
    title: "Languages & Web Foundations",

    technologies: [
      "HTML", "CSS", "JavaScript",
      "TypeScript", "PHP", "Python", "MySQL"
    ],

    skills: [
      {
        name: "HTML5 & Modern CSS3 (Scroll Timelines, Grid, SVG)",
        level: 96,
        label: "Core Daily",
        description: "Semantic markup, CSS-only scroll storytelling, responsive layouts, and prefers-reduced-motion."
      },
      {
        name: "JavaScript (ES6+) & TypeScript",
        level: 90,
        label: "Core Daily",
        description: "Interactive UI controllers, typed React/Next.js components, and dynamic REST API rendering."
      },
      {
        name: "PHP & MySQL",
        level: 83,
        label: "Coursework & Hackathons",
        description: "Server-side programming, relational databases, and dynamic web applications."
      },
      {
        name: "Python",
        level: 70,
        label: "Coursework",
        description: "Programming fundamentals, automation, and data processing."
      }
    ]
  },

  {
    category: "frameworks",
    number: "02",
    title: "Frameworks & Data Integration",

    technologies: [
      "React", "Next.js", "Tailwind CSS",
      "Bootstrap", "REST APIs"
    ],

    skills: [
      {
        name: "React & Next.js",
        level: 85,
        label: "Internship / Client",
        description: "Component-based architecture, reusable interfaces, and dynamic application development."
      },
      {
        name: "Tailwind CSS & Bootstrap",
        level: 85,
        label: "Applied",
        description: "Responsive interfaces, utility-first styling, and reusable design patterns."
      },
      {
        name: "REST APIs & JSON",
        level: 88,
        label: "Core Daily",
        description: "Asynchronous requests, data integration, error handling, and dynamic DOM rendering."
      }
    ]
  },

  {
    category: "design",
    number: "03",
    title: "UI / UX Design & Accessibility",

    technologies: [
      "Figma", "Wireframing", "Prototyping",
      "WCAG", "Responsive Design"
    ],

    skills: [
      {
        name: "UI / UX Design & Prototyping",
        level: 92,
        label: "Core Daily",
        description: "User-centered interfaces, wireframes, high-fidelity prototypes, and intuitive navigation."
      },
      {
        name: "WCAG & Web Accessibility",
        level: 87,
        label: "Applied",
        description: "Semantic HTML, keyboard navigation, ARIA attributes, color contrast, and reduced-motion support."
      },
      {
        name: "Responsive Web Design",
        level: 95,
        label: "Core Daily",
        description: "Mobile-first layouts, CSS Grid, Flexbox, and adaptive interfaces."
      }
    ]
  },

  {
    category: "tools",
    number: "04",
    title: "Tools & Collaboration",

    technologies: [
      "Git", "GitHub", "VS Code",
      "Figma", "Agile", "DevTools"
    ],

    skills: [
      {
        name: "Git & GitHub",
        level: 88,
        label: "Core Daily",
        description: "Version control, branching, pull requests, repository management, and collaborative development."
      },
      {
        name: "VS Code & Browser DevTools",
        level: 95,
        label: "Core Daily",
        description: "Development workflows, debugging, DOM inspection, and performance analysis."
      },
      {
        name: "Figma & Design Handoff",
        level: 90,
        label: "Core Daily",
        description: "Design systems, reusable components, collaborative prototyping, and design-to-code workflows."
      },
      {
        name: "Agile & Client Collaboration",
        level: 80,
        label: "Internship / Client",
        description: "Requirements gathering, iterative development, project coordination, and stakeholder communication."
      }
    ]
  }
];

/* =====================
   02. DOM REFERENCES
========================*/

const container = document.getElementById(
  "toolkit-cards"
);

const filters = document.getElementById(
  "toolkit-filters"
);

const cardTemplate = document.getElementById(
  "toolkit-card-template"
);

const skillTemplate = document.getElementById(
  "toolkit-skill-template"
);

const status = document.getElementById(
  "toolkit-status"
);

/* ===============================
   03. CREATE INDIVIDUAL SKILL
================================== */

function createSkill(skill) {

  // Clone the reusable HTML skill template //
  const fragment = skillTemplate.content.cloneNode(true);

  // Populate skill information //
  fragment.querySelector(".toolkit-skill-name")
    .textContent = skill.name;

  fragment.querySelector(".toolkit-skill-label")
    .textContent = skill.label;

  fragment.querySelector(".toolkit-skill-description")
    .textContent = skill.description;

  // Reference the proficiency meter //
  const meter = fragment.querySelector(
    ".toolkit-skill-meter"
  );

  const fill = fragment.querySelector(
    ".toolkit-skill-meter-fill"
  );

  // Keep proficiency values within the valid range //
  const level = Math.min(100, Math.max(0, skill.level));

  // Update accessibility attributes//
  meter.setAttribute("aria-label", skill.name);
  meter.setAttribute("aria-valuemin", "0");
  meter.setAttribute("aria-valuemax", "100");
  meter.setAttribute("aria-valuenow", String(level));

  meter.setAttribute(
    "aria-valuetext",   
    `${level} out of 100 — ${skill.label}`
  );

  // Pass the proficiency value to CSS //
  fill.style.setProperty(
    "--skill-level",
    `${level}%`
  );

  return fragment;
}

/* ===============================
   04. CREATE TOOLKIT CARD
================================== */

function createCard(group, index) {

  // Clone the reusable HTML card template//
  const fragment = cardTemplate.content.cloneNode(true);

  const card = fragment.querySelector(".toolkit-card");

  // Assign a unique ID and category//
  card.id = `toolkit-${group.category}`;

  card.dataset.category = group.category;

  // Stagger the card entrance animation//
  card.style.setProperty(
    "--card-delay",
    `${index * 80}ms`
  );

  // Populate card header//
  fragment.querySelector(".toolkit-card-number")
    .textContent = `TOOLKIT ${group.number}`;

  fragment.querySelector(".toolkit-card-title")
    .textContent = group.title;

  fragment.querySelector(".toolkit-card-technologies")
    .textContent = group.technologies.join(" · ");

  // Reference the skill list//
  const list = fragment.querySelector(
    ".toolkit-skill-list"
  );

  // Generate and append individual skills//
  group.skills.forEach(skill => {
    list.append(createSkill(skill));
  });

  return fragment;
}

/* ===========================
   05. ANIMATE SKILL METERS
=============================== */

function animateSkillMeters() {

  // Select the newly rendered proficiency bars//
  const meters = container.querySelectorAll(
    ".toolkit-skill-meter-fill"
  );

  // Schedule animations before the next browser repaint//
  requestAnimationFrame(() => {

    meters.forEach(meter => {
      meter.classList.add("is-animated");
    });

  });
}

/* ==============================
   06. UPDATE ACTIVE CATEGORY
=================================*/

function updateActiveFilter(category) {

  const buttons = filters.querySelectorAll(
    ".toolkit-filter"
  );

  buttons.forEach(button => {

    // Determine whether this button is selected //
    const active = button.dataset.category === category;

    // Update its visual state
    button.classList.toggle("is-active", active);

    // Update its accessibility state//
    button.setAttribute(
      "aria-pressed",
      String(active)
    );

  });
}

/* =============================
   07. FILTER TOOLKIT DATA
================================= */

function filterToolkit(category) {

  // Return every toolkit category//
  if (category === "all") {
    return toolkitData;
  }

  // Return only the selected category//
  return toolkitData.filter(
    group => group.category === category
  );
}

/* =======================
   08. RENDER TOOLKIT
==========================*/

function renderToolkit(category = "all") {

  // Retrieve the selected toolkit data//
  const visibleGroups = filterToolkit(category);

  // Create a temporary document fragment//
  const fragment = document.createDocumentFragment();

  // Generate the corresponding toolkit cards//
  visibleGroups.forEach((group, index) => {

    const card = createCard(group, index);

    fragment.append(card);

  });

  // Replace existing cards with newly generated cards//
  container.replaceChildren(fragment);

  // Update the selected category button//
  updateActiveFilter(category);

  // Animate the newly injected proficiency bars//
  animateSkillMeters();

  // Announce the updated results to assistive technology//
  if (status) {

    const count = visibleGroups.length;

    status.textContent = category === "all"
      ? `Showing all ${count} toolkit categories.`
      : `Showing ${visibleGroups[0]?.title ?? "no matching categories"}.`;

  }
}

/* =================================
   09. CATEGORY CLICK EVENT HANDLER
==================================== */

function handleCategoryClick(event) {

  // Identify the clicked category button//
  const button = event.target.closest(
    "button[data-category]"
  );

  // Ignore clicks outside the category buttons//
  if (!button || !filters.contains(button)) {
    return;
  }

  // Retrieve the selected category//
  const category = button.dataset.category;

  // Validate the requested category//
  const validCategory = category === "all" ||
    toolkitData.some(group => group.category === category);

  if (!validCategory) {
    return;
  }

  // Render the selected toolkit category//
  renderToolkit(category);
}

/* =======================
   10. INITIALIZE TOOLKIT
==========================*/

function initializeToolkit() {

  // Verify that the required HTML elements exist//
  if (
    !container ||
    !filters ||
    !cardTemplate ||
    !skillTemplate
  ) {
    console.warn(
      "Toolkit initialization failed: required HTML elements are missing."
    );

    return;
  }

  // Attach a single delegated click event listener//
  filters.addEventListener(
    "click",
    handleCategoryClick
  );

  // Update the full toolkit button count//
  const allButton = filters.querySelector(
    '[data-category="all"]'
  );

  if (allButton) {
    allButton.textContent =
      `Full Toolkit (${toolkitData.length})`;
  }

  // Display all toolkit categories on initial page load
  renderToolkit("all");
}

initializeToolkit();