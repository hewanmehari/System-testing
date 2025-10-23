
describe("Login Page", () => {
  it("displays the login form", () => {
    cy.visit("https://craftcrest.vercel.app/login");

    cy.contains("Sign In").should("be.visible");
    cy.get('input[name="email"]').should("be.visible");
    cy.get('input[name="password"]').should("be.visible");
    cy.get('button[type="submit"]').should("be.visible");
    cy.get('button[type="submit"]').should("have.text", "Sign In");
  });
});