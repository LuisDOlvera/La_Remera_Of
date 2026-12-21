import { describe, expect, it } from "vitest";
import { isIndexable } from "./site";

describe("isIndexable", () => {
  it("solo permite indexar con el valor exacto 'true'", () => {
    expect(isIndexable("true")).toBe(true);
    expect(isIndexable("false")).toBe(false);
    expect(isIndexable("")).toBe(false);
  });
});
