export function func(a: number, b: number): string {
  const result =
    a > 0
      ? b > 0
        ? "both positive"
        : "a positive, b not"
      : b > 0
        ? "b positive, a not"
        : "both non-positive";

  return result;
}
