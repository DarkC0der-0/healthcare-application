import { describe, beforeEach, it } from "cypress"

describe("Authentication", () => {
  beforeEach(() => {
    cy.visit("/login")
  })

  it("should display login form", () => {
    cy.get("h1").should("contain", "Login")
    cy.get("form").should("exist")
    cy.get('input[name="email"]').should("exist")
    cy.get('input[name="password"]').should("exist")
    cy.get('button[type="submit"]').should("exist")
  })

  it("should show validation errors", () => {
    cy.get('button[type="submit"]').click()
    cy.get("form").should("contain", "required")
  })

  it("should navigate to register page", () => {
    cy.contains("Create an account").click()
    cy.url().should("include", "/register")
  })
})
