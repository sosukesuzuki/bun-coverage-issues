import { test, expect } from "vitest";
import { func } from "./func";

// 行5のみを実行するテスト（行6,8,9は実行されない）
test("targeted test - both positive only", () => {
  expect(func(1, 1)).toBe("both positive");
});
