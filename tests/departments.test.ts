
import { describe, it, expect } from "vitest";
import { departments } from "../data/departments";

describe("Departments data", () => {
  it("should contain exactly six departments", () => {
    expect(departments).toHaveLength(6);
  });

  it("should have a name and description for every department", () => {
    departments.forEach((department) => {
      expect(department.name).toBeTruthy();
      expect(department.description).toBeTruthy();
    });
  });

  it("should not contain duplicate department names", () => {
    const names = departments.map((department) => department.name);
    expect(new Set(names).size).toBe(names.length);
  });
});
