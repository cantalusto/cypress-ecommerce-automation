class CartPage {
    // Retorna o elemento que contém o nome do produto no carrinho
    getInventoryItemName() {
        return cy.get('.inventory_item_name');
    }

    // Retorna o botão de "Checkout"
    getCheckoutButton() {
        return cy.get('[data-test="checkout"]');
    }

    // Ação de clicar no botão "Checkout"
    clickCheckout() {
        this.getCheckoutButton().click();
    }
}

export default new CartPage();