import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: "http://127.0.0.1:3000",
    launchOptions: { executablePath: process.env.CHROME },
  },
  webServer: {
    command: "npm start",
    port: 3000,
    reuseExistingServer: !process.env.CI,
  },
});
