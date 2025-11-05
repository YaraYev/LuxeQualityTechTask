
import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import InventoryPage from '../pageobjects/inventory.page.js'
import CartPage from '../pageobjects/cart.page.js';

describe('Checkout', () => {
    const userName = 'standard_user';
    const password = 'secret_sauce';
    const inventoryTitle = 'Products';
    const cartTitle = 'Your Cart';
    const productName = 'Sauce Labs Backpack';

    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login(userName, password)
        await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'User should be redirected to Products page' });
    });

    it('[ID 8] Valid Checkout', async () => {
        await InventoryPage.addProductToCartByName(productName)
        await expect(InventoryPage.cartBadge).toHaveText('1', { message: 'Cart badge should be 1 after adding product' });

        await InventoryPage.openCart()

        await expect(CartPage.title).toHaveText(cartTitle)
        await expect(CartPage.productName).toHaveText(productName)

        await CartPage.clickCheckout()


    });

    it('[ID 9] Checkout without products', async () => {

        await InventoryPage.openCart();
        await expect(CartPage.title).toHaveText(cartTitle)

        await expect(CartPage.productName).not.toExist()
        await CartPage.clickCheckout()

        await expect(CartPage.title).toHaveText(cartTitle, { message: 'User should stay on Cart page' })

        // Unexpected per test case: no known element/selector for "Cart is empty"; using global page text check.
        // TODO: Replace with element-specific assertion once markup is defined.
        await expect($('body')).toHaveTextContaining('Cart is empty')


    });
});