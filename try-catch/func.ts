export function func(value: number): string | number {
  try {
    if (value > 100) {
      throw new Error("Too large");
    }
    if (value < 0) {
      throw new Error("Negative");
    }
    return value * 2;
  } catch (e) {
    if (e instanceof Error) {
      if (e.message === "Too large") {
        return "error: large";
      } else if (e.message === "Negative") {
        return "error: negative";
      }
    }
    return "unknown error";
  }
}