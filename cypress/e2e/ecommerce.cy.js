// Importe TODAS as páginas que você vai usar
import LoginPage from '../pageObjects/LoginPage';
import InventoryPage from '../pageObjects/InventoryPage';
import CartPage from '../pageObjects/CartPage';
import CheckoutPage from '../pageObjects/CheckoutPage';

describe('Fluxo de Compra E-commerce', () => {

    // ✅ CÓDIGO CORRIGIDO E DESCOMENTADO
    beforeEach(function() {
        cy.fixture('users').as('userData');
    });

    it('Deve permitir ao usuário fazer login, adicionar produto e finalizar a compra', function() {
        // 1. Login
        LoginPage.login(this.userData.standard_user.username, this.userData.standard_user.password);
        cy.url().should('include', '/inventory.html');

        // 2. Adicionar produto ao carrinho
        const productName = 'Sauce Labs Backpack';
        InventoryPage.addProductToCart(productName);
        InventoryPage.getShoppingCartBadge().should('have.text', '1');
        
        // 3. Navegar e verificar o carrinho
        InventoryPage.goToCart();
        cy.url().should('include', '/cart.html');
        CartPage.getInventoryItemName().should('contain', productName);

        // 4. Preencher dados do checkout
        CartPage.clickCheckout();
        cy.url().should('include', '/checkout-step-one.html');
        CheckoutPage.fillCheckoutForm('Teste', 'Silva', '50000-000');
        
        // 5. Continuar e finalizar a compra
        CheckoutPage.clickContinue();
        cy.url().should('include', '/checkout-step-two.html');
        CheckoutPage.clickFinish();

        // 6. Verificação Final: Confirma que a compra foi completada
        cy.url().should('include', '/checkout-complete.html');
        CheckoutPage.getCompleteHeader().should('have.text', 'Thank you for your order!');
    });
});