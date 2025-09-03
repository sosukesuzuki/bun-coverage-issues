import { test, expect } from "bun:test";
import { func } from "./func";

test("switch test - case A only", () => {
  expect(func("A")).toBe("Alpha");
});