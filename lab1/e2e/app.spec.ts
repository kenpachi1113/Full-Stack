import { test, expect } from "@playwright/test";

test("home page loads correctly", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/NextApp/);
  await expect(page.getByText("Welcome to")).toBeVisible();
});

test("navigation to articles page works", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Browse Articles/i }).click();
  await expect(page).toHaveURL(/articles/);
  await expect(page.getByText("All Articles")).toBeVisible();
});

test("login page renders correctly", async ({ page }) => {
  await page.goto("/auth/login");
  await expect(page.getByText("Welcome back")).toBeVisible();
  await expect(page.getByText("Continue with Google")).toBeVisible();
  await expect(page.getByText("Continue with GitHub")).toBeVisible();
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
});
