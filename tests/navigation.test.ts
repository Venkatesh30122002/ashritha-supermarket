
import { describe, it, expect } from "vitest";
import { navigationLinks } from "../data/navigation";

describe("Navigation links", () => {
  it("should contain the main website pages", () => {
    const labels = navigationLinks.map((link) => link.label);

    expect(labels).toContain("Home");
    expect(labels).toContain("Departments");
    expect(labels).toContain("Experience");
    expect(labels).toContain("Stores");
    expect(labels).toContain("About");
    expect(labels).toContain("Contact");
  });

  it("should have valid href values", () => {
    navigationLinks.forEach((link) => {
      expect(link.href).toMatch(/^\/[a-z-]*$/);
    });
  });

  it("should not contain duplicate navigation paths", () => {
    const paths = navigationLinks.map((link) => link.href);

    expect(new Set(paths).size).toBe(paths.length);
  });
});
