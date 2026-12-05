/* ===============================
   01. TOOLKIT DATA
================================== */

const toolkitData = [
  {
    category: "languages", number: "01",
    title: "Languages & Web Foundations",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python", "MySQL"],
    skills: [
      {
        name: "HTML5 & Modern CSS3 (Scroll Timelines, Grid, SVG)", level: 96, label: "Core Daily",
        description: "Semantic markup, CSS-only scroll storytelling, responsive layouts, and prefers-reduced-motion."
      },
      {
        name: "JavaScript (ES6+) & TypeScript", level: 90, label: "Core Daily",
        description: "Interactive UI controllers, typed React/Next.js components, and dynamic REST API rendering."
      },
      {
        name: "PHP & MySQL", level: 83, label: "Coursework & Hackathons",
        description: "Server-side programming, relational databases, and dynamic web applications."
      },
      {
        name: "Python", level: 70, label: "Coursework",
        description: "Programming fundamentals, automation, and data processing."
      },
    ]
  },

  {
    category: "frameworks", number: "02",
    title: "Frameworks & Data Integration",
    technologies: ["React", "Next.js", "Tailwind CSS", "Bootstrap", "REST APIs"],
    skills: [
      {
        name: "React & Next.js", level: 85, label: "Internship / Client",
        description: "Component-based architecture, reusable interfaces, and dynamic application development."
      },
      {
        name: "Tailwind CSS & Bootstrap", level: 85, label: "Applied",
        description: "Responsive interfaces, utility-first styling, and reusable design patterns."
      },
      {
        name: "REST APIs & JSON", level: 88, label: "Core Daily",
        description: "Asynchronous requests, data integration, error handling, and dynamic DOM rendering."
      },
    ]
  },

  {
    category: "design", number: "03",
    title: "UI / UX Design & Accessibility",
    technologies: ["Figma", "Wireframing", "Prototyping", "WCAG", "Responsive Design"],
    skills: [
      {
        name: "UI / UX Design & Prototyping", level: 92, label: "Core Daily",
        description: "User-centered interfaces, wireframes, high-fidelity prototypes, and intuitive navigation."
      },
      {
        name: "WCAG & Web Accessibility", level: 87, label: "Applied",
        description: "Semantic HTML, keyboard navigation, ARIA attributes, color contrast, and reduced-motion support."
      },
      {
        name: "Responsive Web Design", level: 95, label: "Core Daily",
        description: "Mobile-first layouts, CSS Grid, Flexbox, and adaptive interfaces."
      },
    ]
  },
  
  {
    category: "tools", number: "04",
    title: "Tools & Collaboration",
    technologies: ["Git", "GitHub", "VS Code", "Figma", "Agile", "DevTools"],
    skills: [
      {
        name: "Git & GitHub", level: 88, label: "Core Daily",
        description: "Version control, branching, pull requests, repository management, and collaborative development."
      },
      {
        name: "VS Code & Browser DevTools", level: 95, label: "Core Daily",
        description: "Development workflows, debugging, DOM inspection, and performance analysis."
      },
      {
        name: "Figma & Design Handoff", level: 90, label: "Core Daily",
        description: "Design systems, reusable components, collaborative prototyping, and design-to-code workflows."
      },
      {
        name: "Agile & Client Collaboration", level: 80, label: "Internship / Client",
        description: "Requirements gathering, iterative development, project coordination, and stakeholder communication."
      },
    ]
  },
];

/* ===============================
  02. DOM REFERENCES
================================== */

const container = document.getElementById("toolkit-cards");
const filters = document.getElementById("toolkit-filters");
const cardTemplate = document.getElementById("toolkit-card-template");
const skillTemplate = document.getElementById("toolkit-skill-template");
const status = document.getElementById("toolkit-status");

/* ===============================
  03. POPULATE TEMPLATE TEXT
================================== */

function populateText(fragment, prefix, fields) {
  // Populate matching template elements with their text values //
  Object.entries(fields).forEach(([key, value]) => {
    fragment.querySelector(`.toolkit-${prefix}-${key}`).textContent = value;
  });
}

/* ===============================
  04. CREATE INDIVIDUAL SKILL
================================== */

function createSkill(skill) {
  // Clone the reusable HTML skill template //
  const fragment = skillTemplate.content.cloneNode(true);
  const { name, label, description } = skill;
  // Keep proficiency values within the valid range //
  const level = Math.min(100, Math.max(0, skill.level));
  const meter = fragment.querySelector(".toolkit-skill-meter");

  // Populate skill information //
  populateText(fragment, "skill", { name, label, description });
  // Update accessibility attributes //
  meter.setAttribute("aria-label", name);
  meter.setAttribute("aria-valuenow", String(level));
  meter.setAttribute("aria-valuetext", `${level} out of 100 — ${label}`);
  // Pass the proficiency value to CSS //
  fragment.querySelector(".toolkit-skill-meter-fill")
    .style.setProperty("--skill-level", `${level}%`);
  return fragment;
}

/* ===============================
  05. CREATE TOOLKIT CARD
================================== */

function createCard(group) {
  // Clone the reusable HTML card template //
  const fragment = cardTemplate.content.cloneNode(true);
  const card = fragment.querySelector(".toolkit-card");
  // Assign a unique ID and category //
  card.id = `toolkit-${group.category}`;
  card.dataset.category = group.category;
  // Populate card header //
  populateText(fragment, "card", {
    number: `TOOLKIT ${group.number}`,
    title: group.title,
    technologies: group.technologies.join(" · ")
  });
  // Generate and append individual skills //
  fragment.querySelector(".toolkit-skill-list").append(...group.skills.map(createSkill));
  return fragment;
}

/* ===============================
  06. RENDER TOOLKIT
================================== */

function renderToolkit(category = "all") {
  // Retrieve the selected toolkit data //
  const groups = category === "all" ? toolkitData :
    toolkitData.filter(group => group.category === category);
  // Replace existing cards with newly generated cards //
  container.replaceChildren(...groups.map(createCard));

  // Update the selected category button //
  filters.querySelectorAll(".toolkit-filter").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.category === category));
  });

  // Select the newly rendered proficiency bars //
  const meters = container.querySelectorAll(".toolkit-skill-meter-fill");
  // Schedule animations before the next browser repaint //
  requestAnimationFrame(() => requestAnimationFrame(() => {
    meters.forEach(meter => meter.classList.add("is-animated"));
  }));

  // Announce the updated results to assistive technology //
  if (status) {
    status.textContent = category === "all"
      ? `Showing all ${groups.length} toolkit categories.`
      : `Showing ${groups[0]?.title ?? "no matching categories"}.`;
  }
}

/* ===============================
  07. INITIALIZE TOOLKIT
================================== */

function initializeToolkit() {
  // Verify that the required HTML elements exist //
  if (!container || !filters || !cardTemplate || !skillTemplate) {
    console.warn("Toolkit initialization failed: required HTML elements are missing.");
    return;
  }

  // Attach a single delegated click event listener //
  filters.addEventListener("click", event => {
    // Identify the clicked category button //
    const button = event.target.closest("button[data-category]");
    // Ignore clicks outside the category buttons //
    if (!button || !filters.contains(button)) return;
    // Retrieve the selected category //
    const { category } = button.dataset;
    // Validate and render the selected category //
    if (category === "all" || toolkitData.some(group => group.category === category)) {
      renderToolkit(category);
    }
  });

  // Update the full toolkit button count //
  const allButton = filters.querySelector('[data-category="all"]');
  if (allButton) allButton.textContent = `Full Toolkit (${toolkitData.length})`;
  // Display all toolkit categories on initial page load //
  renderToolkit();
}

initializeToolkit();