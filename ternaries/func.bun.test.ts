import { test, expect } from "bun:test";
import { func } from "./func";

test("targeted test - both positive only", () => {
  expect(func(1, 1)).toBe("both positive");
});
