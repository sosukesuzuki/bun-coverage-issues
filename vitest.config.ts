import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    exclude: ["**/*.bun.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      all: false,
      include: ["**/*.ts"],
      exclude: ["**/*.test.ts", "**/*.vitest.test.ts", "test-debug*.ts"],
    },
  },
});
