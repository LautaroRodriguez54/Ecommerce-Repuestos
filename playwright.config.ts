import { defineConfig, devices } from "@playwright/test";

const database = process.env.E2E_DATABASE_URL;
if (!database) throw new Error("Definí E2E_DATABASE_URL para una base local de pruebas.");
const parsed = new URL(database);
if (!["localhost", "127.0.0.1", "::1"].includes(parsed.hostname) || parsed.pathname !== "/ecommerce_e2e") {
  throw new Error("Las pruebas requieren una base local dedicada llamada ecommerce_e2e.");
}

export default defineConfig({
  testDir: "./testing",
  workers: 1,
  use: { baseURL: "http://127.0.0.1:3100", ...devices["Desktop Chrome"] },
  webServer: {
    command: "npm run dev -- --webpack --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 120000,
    env: {
      DATABASE_URL: database,
      DIRECT_URL: database,
    },
  },
});
