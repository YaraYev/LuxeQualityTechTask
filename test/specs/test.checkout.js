import { expect, $ } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';
import CartPage from '../pageobjects/cart.page.js';
import CheckoutOnePage from '../pageobjects/checkoutOne.page.js';
import CheckoutTwoPage from '../pageobjects/checkoutTwo.page.js';
import CheckoutCompletePage from '../pageobjects/checkoutComplete.page.js';
import { faker } from '@faker-js/faker';

describe('Checkout', () => {
    const userName = 'standard_user';
    const password = 'secret_sauce';
    const inventoryTitle = 'Products';
    const cartTitle = 'Your Cart';
    const checkoutOneTitle = 'Checkout: Your Information';
    const checkoutTwoTitle = 'Checkout: Overview';
    const checkoutCompleteTitle = 'Checkout: Complete!';
    const productName = 'Sauce Labs Backpack';
    const name = faker.person.firstName();
    const lastName = faker.person.lastName();
    const code = faker.location.zipCode();

    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login(userName, password);
        await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'User should be redirected to Products page' });
    });

    it('[ID 8] Valid Checkout', async () => {

        const startPrice = await InventoryPage.getPriceByName(productName);
        await InventoryPage.addProductToCartByName(productName);

        await expect(InventoryPage.cartBadge).toHaveText('1', { message: 'Cart badge should be 1 after adding product' });

        await InventoryPage.openCart();

        await expect(CartPage.title).toHaveText(cartTitle, { message: 'User should be redirected to Your Cart page' });
        await expect(CartPage.productName).toHaveText(productName, { message: 'Added previously product should be displayed' });

        await CartPage.clickCheckout();

        await expect(CheckoutOnePage.title).toHaveText(checkoutOneTitle, { message: 'Checkout page is opened.' });

        await CheckoutOnePage.setFirstName(name);
        await expect(CheckoutOnePage.inputFirstName).toHaveValue(name, { message: 'First name should be entered correctly' });

        await CheckoutOnePage.setLastName(lastName);
        await expect(CheckoutOnePage.inputLastName).toHaveValue(lastName, { message: 'Last name should be entered correctly' });

        await CheckoutOnePage.setZipCode(code);
        await expect(CheckoutOnePage.inputZipCode).toHaveValue(code, { message: 'Zip code should be entered correctly' });

        await CheckoutOnePage.clickContinue();

        await expect(CheckoutTwoPage.title).toHaveText(checkoutTwoTitle, { message: 'Checkout Overview page is opened.' });
        await expect(CheckoutTwoPage.productName).toHaveText(productName, { message: 'Added product has correct name.' });

        const itemTotal = await CheckoutTwoPage.getItemTotalValue();
        expect(startPrice).toEqual(itemTotal, { message: 'Item total on checkout overview should match the product price from inventory page' });

        await CheckoutTwoPage.clickFinish();

        await expect(CheckoutCompletePage.title).toHaveText(checkoutCompleteTitle, { message: 'Checkout Complete page is opened.' });

        await expect(CheckoutCompletePage.completeText).toBeDisplayed();
        await expect(CheckoutCompletePage.completeText).toHaveText('Thank you for your order!', { message: 'User should see confirmation message after successful checkout' });

        await CheckoutCompletePage.clickBackHome();

        await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'User should be redirected to the Products page after clicking Back Home' });

        await expect(InventoryPage.cartBadge).not.toBeExisting({ message: 'Cart badge should not exist after completing checkout' });

        const items = await InventoryPage.getItemsCount();
        expect(items).toBeGreaterThan(0, 'All products should be visible on the Products page');
    });

    it.skip('[ID 9] Checkout without products', async () => {
        await InventoryPage.openCart();
        await expect(CartPage.title).toHaveText(cartTitle, { message: 'User should be redirected to Your Cart page.' });

        await expect(CartPage.productName).not.toExist({ message: 'No product is present.' });
        await CartPage.clickCheckout();

        await expect(CartPage.title).toHaveText(cartTitle, { message: 'User should stay on Cart page' });

        // Unexpected per test case: no known element/selector for "Cart is empty"; using global page text check.
        // TODO: Replace with element-specific assertion once markup is defined.
        await expect($('body')).toHaveTextContaining('Cart is empty');


    });
});