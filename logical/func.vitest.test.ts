import { test, expect } from "vitest";
import { func } from "./func";

test("logical OR test - early true", () => {
  expect(func(15, 5)).toBe(true);
});