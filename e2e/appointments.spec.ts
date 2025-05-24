import { test, expect } from "@playwright/test"

test.describe("Appointments", () => {
  test.beforeEach(async ({ page }) => {
    // Mock login
    await page.goto("/login")
    await page.fill('input[name="email"]', "test@example.com")
    await page.fill('input[name="password"]', "password")
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/.*dashboard/)
  })

  test("should navigate to appointments page", async ({ page }) => {
    await page.locator("text=Appointments").click()
    await expect(page).toHaveURL(/.*appointments/)
    await expect(page.locator("h1")).toContainText("Appointments")
  })

  test("should book a new appointment", async ({ page }) => {
    await page.goto("/appointments/book")
    await page.selectOption('select[name="doctor"]', { index: 1 })
    await page.fill('input[name="date"]', "2023-12-01")
    await page.selectOption('select[name="time"]', "10:00 AM")
    await page.fill('textarea[name="reason"]', "Annual checkup")
    await page.click('button[type="submit"]')
    await expect(page).toHaveURL(/.*confirmation/)
    await expect(page.locator("h1")).toContainText("Confirmation")
  })
})
