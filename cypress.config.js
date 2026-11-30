const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    supportFile: "cypress/support/e2e.js",
    video: false,
    // The fixed navbar covers elements scrolled to the top of the viewport.
    scrollBehavior: "center",
  },
});
