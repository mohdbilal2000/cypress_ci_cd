import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    projectId: "ek7s37",
    baseUrl: "https://www.saucedemo.com",
    setupNodeEvents(on, config) {
      // node events here (if needed)
    },
  
  },
});
