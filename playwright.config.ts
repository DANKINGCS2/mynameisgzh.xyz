import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: "http://127.0.0.1:4378",
    channel: "chrome",
    launchOptions: { args: ["--mute-audio"] },
  },
  webServer: {
    command: process.env.STATIC_SITE
      ? "npm run preview -- --host 127.0.0.1 --port 4378 --strictPort"
      : "npm run start -- -H 127.0.0.1 -p 4378",
    port: 4378,
  },
});
