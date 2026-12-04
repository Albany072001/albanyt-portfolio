const projectFilters = document.querySelectorAll(".works-filter[data-category]"); // Store all project filters //
const projectCards = document.querySelectorAll(".project-card"); // Store all project cards //
const projectStatus = document.getElementById("works-status"); // Store the project status element //

projectFilters.forEach((filter) => { // Loop through each project filter //
  filter.addEventListener("click", () => { 
    const selectedCategory = filter.dataset.category;
    let visibleCount = 0;

    projectFilters.forEach((option) => { // Loop through each project filter again to update the aria-pressed attribute //
      option.setAttribute("aria-pressed", String(option === filter));
    });

    projectCards.forEach((card) => { // Loop through each project card //
      const isVisible =
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory;

      card.hidden = !isVisible;

      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (projectStatus) { // Check if the project status element exists //
      projectStatus.textContent =
        visibleCount === 1
          ? "1 project is shown"
          : `${visibleCount} projects are shown`;
    }
  });
});