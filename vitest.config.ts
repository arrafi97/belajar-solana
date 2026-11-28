import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["pelajaran/**/*.test.ts"],
    testTimeout: 60_000,
  },
});
