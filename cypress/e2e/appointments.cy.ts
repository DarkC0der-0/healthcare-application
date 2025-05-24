import { describe, beforeEach, it } from "cypress"
import { cy } from "cypress"

describe("Appointments", () => {
  beforeEach(() => {
    // Mock login
    cy.visit("/login")
    cy.get('input[name="email"]').type("test@example.com")
    cy.get('input[name="password"]').type("password")
    cy.get('button[type="submit"]').click()
    cy.url().should("include", "/dashboard")
  })

  it("should navigate to appointments page", () => {
    cy.contains("Appointments").click()
    cy.url().should("include", "/appointments")
    cy.get("h1").should("contain", "Appointments")
  })

  it("should book a new appointment", () => {
    cy.visit("/appointments/book")
    cy.get('select[name="doctor"]').select(1)
    cy.get('input[name="date"]').type("2023-12-01")
    cy.get('select[name="time"]').select("10:00 AM")
    cy.get('textarea[name="reason"]').type("Annual checkup")
    cy.get('button[type="submit"]').click()
    cy.url().should("include", "/appointments/confirmation")
    cy.get("h1").should("contain", "Confirmation")
  })
})
