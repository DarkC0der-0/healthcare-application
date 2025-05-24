import { test, expect } from "@playwright/test"

test.describe("Authentication", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login")
  })

  test("should display login form", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("Login")
    await expect(page.locator("form")).toBeVisible()
    await expect(page.locator('input[name="email"]')).toBeVisible()
    await expect(page.locator('input[name="password"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test("should show validation errors", async ({ page }) => {
    await page.locator('button[type="submit"]').click()
    await expect(page.locator("form")).toContainText("required")
  })

  test("should navigate to register page", async ({ page }) => {
    await page.locator("text=Create an account").click()
    await expect(page).toHaveURL(/.*register/)
  })
})
