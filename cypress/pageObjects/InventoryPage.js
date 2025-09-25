class InventoryPage {
    // Retorna o título "Products" da página
    getTitle() {
        return cy.get('.title');
    }

    // Retorna o ícone do carrinho de compras
    getShoppingCartLink() {
        return cy.get('.shopping_cart_link');
    }

    // Retorna o número que aparece no ícone do carrinho
    getShoppingCartBadge() {
        return cy.get('.shopping_cart_badge');
    }

    /**
     * Encontra um produto pelo nome e clica no seu botão "Add to cart"
     * @param {string} productName - O nome exato do produto a ser adicionado
     */
    addProductToCart(productName) {
        // Encontra o container do item que tem o texto do produto
        // e, dentro dele, busca o botão e clica
        cy.contains('.inventory_item', productName)
          .find('button[data-test^="add-to-cart"]')
          .click();
    }

    // Ação de clicar no ícone para ir ao carrinho
    goToCart() {
        this.getShoppingCartLink().click();
    }
}

export default new InventoryPage();