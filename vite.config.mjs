import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const fromRoot = (relativePath) =>
  fileURLToPath(new URL(relativePath, import.meta.url));

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    globals: true,
    css: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
    },
    alias: [
      { find: /^gsap$/, replacement: fromRoot("./src/test-utils/gsapMock.js") },
      {
        find: /^gsap\/ScrollTrigger$/,
        replacement: fromRoot("./src/test-utils/scrollTriggerMock.js"),
      },
      { find: /^lenis$/, replacement: fromRoot("./src/test-utils/lenisMock.js") },
      {
        find: /^lenis\/dist\/lenis\.css$/,
        replacement: fromRoot("./src/test-utils/styleMock.js"),
      },
    ],
  },
});
