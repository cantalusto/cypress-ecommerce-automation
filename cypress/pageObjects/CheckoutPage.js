class CheckoutPage {
    // --- Elementos do Passo 1: Suas Informações ---

    getFirstNameInput() {
        return cy.get('[data-test="firstName"]');
    }

    getLastNameInput() {
        return cy.get('[data-test="lastName"]');
    }

    getPostalCodeInput() {
        return cy.get('[data-test="postalCode"]');
    }

    getContinueButton() {
        return cy.get('[data-test="continue"]');
    }

    // --- Elementos do Passo 2: Visão Geral ---

    getFinishButton() {
        return cy.get('[data-test="finish"]');
    }

    // --- Elementos da Página de Conclusão ---

    getCompleteHeader() {
        return cy.get('.complete-header');
    }


    // --- Ações ---

    /**
     * Preenche o formulário de informações do checkout
     * @param {string} firstName 
     * @param {string} lastName 
     * @param {string} postalCode 
     */
    fillCheckoutForm(firstName, lastName, postalCode) {
        this.getFirstNameInput().type(firstName);
        this.getLastNameInput().type(lastName);
        this.getPostalCodeInput().type(postalCode);
    }

    clickContinue() {
        this.getContinueButton().click();
    }

    clickFinish() {
        this.getFinishButton().click();
    }
}

export default new CheckoutPage();