// Global Cypress setup. Add custom commands here.

// Disable smooth scrolling so Cypress's actionability checks don't run
// mid-animation (the page uses `scroll-behavior: smooth`).
Cypress.on("window:before:load", (win) => {
  win.addEventListener("DOMContentLoaded", () => {
    const style = win.document.createElement("style");
    style.textContent = "html { scroll-behavior: auto !important; }";
    win.document.head.appendChild(style);
  });
});
