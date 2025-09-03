import { test, expect } from "bun:test";
import { func } from "./func";

test("try-catch test - normal value", () => {
  expect(func(50)).toBe(100);
});