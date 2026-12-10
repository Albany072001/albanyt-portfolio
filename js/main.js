/* ============================
   01. MOBILE NAVIGATION BUTTON
================================ */

const menuToggle = document.getElementById("menu-toggle"); // Locates elements from DOM //
const primaryNavigation = document.getElementById("primary-navigation"); // Locates elements from DOM //

if (menuToggle && primaryNavigation) { // Verifies elements exits // 

    // Toggle the mobile navigation. //
    menuToggle.addEventListener("click", () => { //Listen for click events//

        const isOpen = primaryNavigation.classList.toggle("is-open"); // Check if the navigation is open//

        menuToggle.setAttribute("aria-expanded", String(isOpen)); // Update the attribute to reflect//

    });

    // Close the navigation when Escape is pressed. //
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" && //Check whether the navigation is open//
            primaryNavigation.classList.contains("is-open") // the mobile navigation is open. //
        ) {
            primaryNavigation.classList.remove("is-open"); // Remove the open state to collapse the navigation//
            menuToggle.setAttribute("aria-expanded", "false"); //Update the accessibility state.//
            menuToggle.focus();
        }
    });

    // Enable JavaScript-dependent navigation styles. //
    document.documentElement.classList.add("js-enabled");
}

/* ======================
   02. DARK MODE BUTTON
========================== */

const themeToggle = document.querySelector("#theme-toggle");
const root = document.documentElement;

// Retrieve the previously selected theme
const savedTheme = localStorage.getItem("theme");

// Detect the user's system preference
const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches ? "dark" : "light";

// Apply theme
function setTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("theme", theme);

    themeToggle.setAttribute(
        "aria-pressed",
        String(theme === "dark")
    )
}

setTheme(savedTheme || systemTheme);

// Toggle theme
themeToggle.addEventListener("click", () => {
    const newTheme = root.dataset.theme === "dark" ? "light" : "dark";
    
    setTheme(newTheme);
});

/* ===============================
   03. PRINT BUTTON (RESUME PAGE)
=================================== */

document.querySelector("#print-resume").addEventListener("click", () => {
    window.print();
});