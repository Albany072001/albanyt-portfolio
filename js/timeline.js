/* =========================
   TIMELINE CATEGORY FILTERS
============================ */

const timelineFilters = document.querySelector(".timeline-filters"); // Select the container that holds all category filter buttons.//
const filterButtons = document.querySelectorAll(".timeline-filter"); // Select all individual category filter buttons. //
const timelineEntries = document.querySelectorAll(".timeline-entry"); // Select all timeline entries. //
const timelineStatus = document.querySelector("#timeline-status"); // Select the status element used to announce filtering results //

// Update category counts
function updateCounts() {  // Iterate through each category button. //
    filterButtons.forEach(button => {
        const category = button.dataset.filter;

        const count = category === "all" // Retrieve the category from the data-filter attribute. //
            ? timelineEntries.length
            : [...timelineEntries].filter(
                entry => entry.dataset.category === category
            ).length;
        
        // Update the count display for the button // 
        button.querySelector("[data-count]").textContent = count; 
    });
}

// Filter timeline entries
function filterTimeline(category) { // Keep track of how many entries are currently visible. //
    let visibleCount = 0;

    timelineEntries.forEach(entry => { // Iterate through every timeline entry. //
        const isVisible =
            category === "all" ||
            entry.dataset.category === category;

        entry.hidden = !isVisible; // Determine whether the entry should be displayed. //

        if (isVisible) { // Increment the visible count //
            visibleCount++;
        }
    });

    // Update the status element with the number of visible entries //
    timelineStatus.textContent =
        `Showing ${visibleCount} of ${timelineEntries.length} entries.`;
}

// Handle category selection
filterButtons.forEach(button => { // Listen for user interaction with the category button.//
    button.addEventListener("click", () => {

        filterButtons.forEach(filter => { // Update the aria-pressed attribute for each filter button. //
            filter.setAttribute(
                "aria-pressed",
                String(filter === button)
            );
        });

        filterTimeline(button.dataset.filter); // Retrieve the selected category and pass it //
    });
    });

// initialize timeline
if (timelineFilters) {  // Calculate and display the initial category counts. //
    updateCounts();
    filterTimeline("all");
    timelineFilters.hidden = false;
}