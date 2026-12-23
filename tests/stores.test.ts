
import { describe, it, expect } from "vitest";
import { stores } from "../data/stores";

describe("Store data", () => {
  it("should contain exactly two sample stores", () => {
    expect(stores).toHaveLength(2);
  });

  it("should mark every store as a sample", () => {
    stores.forEach((store) => {
      expect(store.isSample).toBe(true);
    });
  });

  it("should have valid store information", () => {
    stores.forEach((store) => {
      expect(store.id).toBeTypeOf("number");
      expect(store.name).toBeTruthy();
      expect(store.area).toBeTruthy();
      expect(store.description).toBeTruthy();
    });
  });

  it("should not contain duplicate store IDs", () => {
    const ids = stores.map((store) => store.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
