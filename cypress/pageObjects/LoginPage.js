class LoginPage {
    // Método para visitar a página de login
    visit() {
        cy.visit('https://www.saucedemo.com/');
    }

    // Métodos para obter os elementos da página
    getUsernameInput() {
        return cy.get('[data-test="username"]');
    }

    getPasswordInput() {
        return cy.get('[data-test="password"]');
    }

    getLoginButton() {
        return cy.get('[data-test="login-button"]');
    }

    // Métodos de ação que combinam passos
    fillUsername(username) {
        this.getUsernameInput().type(username);
    }

    fillPassword(password) {
        this.getPasswordInput().type(password);
    }

    clickLogin() {
        this.getLoginButton().click();
    }

    // Método principal que encapsula o fluxo de login
    login(username, password) {
        this.visit();
        this.fillUsername(username);
        this.fillPassword(password);
        this.clickLogin();
    }
}

// Exporta a classe para que possa ser usada nos testes
export default new LoginPage();