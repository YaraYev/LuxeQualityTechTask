import { expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';
import CartPage from '../pageobjects/cart.page.js';
import { loginAsStandardUser } from '../utils/utils.js';
import { USERS } from '../data/users.js';


describe('Cart', () => {
   const inventoryTitle = 'Products';
   const cartTitle = 'Your Cart';
   const productName = 'Sauce Labs Backpack';

   beforeEach(async () => {
      await loginAsStandardUser();
      await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'User should be redirected to Products page' });
   });

   it('[ID 5] Saving the card after logout', async () => {
      await InventoryPage.addProductToCartByName(productName);
      await expect(InventoryPage.cartBadge).toHaveText('1', { message: 'Cart badge should be 1 after adding product' });

      await InventoryPage.sidebar.open();

      await expect(InventoryPage.sidebar.allItemsLink).toBeDisplayed({ message: 'All Items should be visible' });
      await expect(InventoryPage.sidebar.aboutLink).toBeDisplayed({ message: 'About should be visible' });
      await expect(InventoryPage.sidebar.logoutLink).toBeDisplayed({ message: 'Logout should be visible' });
      await expect(InventoryPage.sidebar.resetStateLink).toBeDisplayed({ message: 'Reset App State should be visible' });

      await InventoryPage.sidebar.clickLogout();

      await expect(LoginPage.btnLogin).toBeDisplayed({ message: 'Should be redirected to Login page' });
      await expect(LoginPage.inputUsername).toHaveValue('', { message: 'Username field is empty' });
      await expect(LoginPage.inputPassword).toHaveValue('', { message: 'Password field is empty' });

      await LoginPage.login(USERS.standard.username, USERS.standard.password);
      await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'User should be redirected to Products page' });
      await expect(InventoryPage.cartBadge).toHaveText('1', { message: 'Cart badge should remain after re-login' });

      await InventoryPage.openCart();
      await expect(CartPage.title).toHaveText(cartTitle, { message: 'User should be redirected to Your Cart page' });
      await expect(CartPage.productName).toHaveText(productName, { message: 'Added previously product should be displayed' });

   });
});