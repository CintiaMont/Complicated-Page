describe('Homepage Tests', () => {
    beforeEach(() => {
        cy.visit('/') // Visit the homepage
    });

    it('should display the correct title', () => {
        cy.title().should('eq', 'Expected Title'); // Replace with the expected title
    });

    it('should have a visible header', () => {
        cy.get('header').should('be.visible'); // Check if the header is visible
    });

    it('should navigate to the about page when the about link is clicked', () => {
        cy.get('a[href="/about"]').click(); // Click on the about link
        cy.url().should('include', '/about'); // Verify the URL includes '/about'
    });

    it('should display a welcome message', () => {
        cy.get('.welcome-message').should('contain', 'Welcome to our website!'); // Check for a welcome message
    });
});