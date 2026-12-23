
import { test, expect } from "@playwright/test";

test("homepage should load successfully", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Ashritha Supermarket/);

  await expect(
    page.getByRole("heading", { level: 1 })
  ).toBeVisible();
});

test("homepage should display main navigation", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("link", { name: "Departments" }).first()
  ).toBeVisible();

  await expect(
    page.getByRole("link", { name: "Stores" }).first()
  ).toBeVisible();
});

test("all main website pages should load successfully", async ({ page }) => {
  const routes = [
    "/",
    "/departments",
    "/experience",
    "/stores",
    "/about",
    "/contact",
    "/privacy",
  ];

  for (const route of routes) {
    const response = await page.goto(route);

    expect(response?.status()).toBe(200);
  }
});

test("invalid page should display custom 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");

  expect(response?.status()).toBe(404);

  await expect(
    page.getByRole("heading", { level: 1 })
  ).toBeVisible();
});
test("mobile menu should open and close after navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Open menu" });

  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileNavigation = page.getByRole("navigation", {
    name: "Mobile navigation",
  });

  await expect(mobileNavigation).toBeVisible();
  await expect(
    mobileNavigation.getByRole("link", { name: "Departments" })
  ).toBeVisible();

  await mobileNavigation.getByRole("link", { name: "Departments" }).click();

  await expect(page).toHaveURL(/\/departments\/?$/);
  await expect(
    page.getByRole("button", { name: "Open menu" })
  ).toBeVisible();
});
test("mobile navigation should open and close correctly", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Open menu" });

  await expect(menuButton).toBeVisible();
  await menuButton.click();

  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" })
  ).toBeVisible();

  await expect(
    page.getByRole("link", { name: "Departments" }).last()
  ).toBeVisible();

  await page.getByRole("link", { name: "Departments" }).last().click();

  await expect(page).toHaveURL(/\/departments$/);
});

test("store search should find a store by name", async ({ page }) => {
  await page.goto("/stores");

  const search = page.getByRole("searchbox", {
    name: "Search stores by name or area",
  });

  await search.fill("Demo Market A");

  await expect(page.getByText("Demo Market A")).toBeVisible();
  await expect(page.getByText("Demo Market B")).toHaveCount(0);
});

test("store search should find stores by area", async ({ page }) => {
  await page.goto("/stores");

  const search = page.getByRole("searchbox", {
    name: "Search stores by name or area",
  });

  await search.fill("Sample location");

  await expect(page.getByText("Demo Market A")).toBeVisible();
  await expect(page.getByText("Demo Market B")).toBeVisible();
});

test("store search should show a message when no stores match", async ({ page }) => {
  await page.goto("/stores");

  const search = page.getByRole("searchbox", {
    name: "Search stores by name or area",
  });

  await search.fill("Nonexistent Store");

  await expect(
    page.getByRole("heading", { name: "No stores found" })
  ).toBeVisible();

  await expect(page.getByText("Demo Market A")).toHaveCount(0);
  await expect(page.getByText("Demo Market B")).toHaveCount(0);
});


test("main pages should not have horizontal overflow on different screen sizes", async ({ page }) => {
  const viewports = [
    { width: 360, height: 800 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ];

  const routes = ["/", "/departments", "/stores"];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);

    for (const route of routes) {
      await page.goto(route);

      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth >
          document.documentElement.clientWidth;
      });

      expect(
        hasHorizontalOverflow,
        `Horizontal overflow on ${route} at ${viewport.width}px`
      ).toBe(false);
    }
  }
});


test("mobile navigation should work with keyboard controls", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.locator(
    'button[aria-controls="mobile-navigation"]'
  );

  await menuButton.focus();
  await page.keyboard.press("Enter");

  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await expect(menuButton).toHaveAccessibleName("Close menu");

  const mobileNavigation = page.getByRole("navigation", {
    name: "Mobile navigation",
  });

  await expect(mobileNavigation).toBeVisible();

  const departmentsLink = mobileNavigation.getByRole("link", {
    name: "Departments",
  });

  await departmentsLink.focus();
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/departments$/);
});

test("every main page should have exactly one H1 heading", async ({ page }) => {
  const routes = [
    "/",
    "/departments",
    "/experience",
    "/stores",
    "/about",
    "/contact",
    "/privacy",
  ];

  for (const route of routes) {
    await page.goto(route);

    const headingCount = await page.getByRole("heading", {
      level: 1,
    }).count();

    expect(
      headingCount,
      `${route} should have exactly one H1 heading`
    ).toBe(1);
  }
});
