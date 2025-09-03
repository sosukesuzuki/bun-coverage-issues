import { test, expect } from "bun:test";
import { func } from "./func";

test("logical OR test - early true", () => {
  expect(func(15, 5)).toBe(true);
});