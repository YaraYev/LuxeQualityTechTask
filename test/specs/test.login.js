import { expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';
import { faker } from '@faker-js/faker';
import { loginAsStandardUser } from '../utils/utils.js';
import { USERS } from '../data/users.js';

describe('Login', () => {
  const inventoryTitle = 'Products';
  const invalidPwd = faker.internet.password({ length: 7 });
  const invalidUser = faker.internet.username();
  const errorText = 'Epic sadface: Username and password do not match any user in this service';

  describe('Login scenarios', () => {

    beforeEach(async () => {
      await LoginPage.open();
    });

    it('[ID 1] Valid login', async () => {
      await LoginPage.setUserName(USERS.standard.username);
      await expect(LoginPage.inputUsername).toHaveValue(USERS.standard.username, { message: 'Username should be entered correctly' });

      await LoginPage.setPwd(USERS.standard.password);
      await expect(LoginPage.inputPassword).toHaveValue(USERS.standard.password, { message: 'Password should be entered correctly' });
      await expect(LoginPage.inputPassword).toHaveAttribute('type', 'password', { message: 'Password should be represented as dots' });

      await LoginPage.clickLogin();

      await expect(InventoryPage.title).toBeDisplayed({ message: 'User should be redirected to Products page' });
      await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'Products title should match expected text' });

      await expect(InventoryPage.cartLink).toBeDisplayed({ message: 'Cart icon should be visible after login' });

      const items = await InventoryPage.getItemsCount();
      expect(items).toBeGreaterThan(0, 'Products should be visible on the Products page');
    });

    it('[ID 2] Login with invalid password', async () => {
      await LoginPage.setUserName(USERS.standard.username);
      await expect(LoginPage.inputUsername).toHaveValue(USERS.standard.username, { message: 'Username should be entered correctly', });

      await LoginPage.setPwd(invalidPwd);
      await expect(LoginPage.inputPassword).toHaveValue(invalidPwd, { message: 'Password should be entered correctly', });
      await expect(LoginPage.inputPassword).toHaveAttribute('type', 'password', { message: 'Password should be represented as dots', });

      await LoginPage.clickLogin();

      await expect(LoginPage.usernameErrorIcon).toBeDisplayed({ message: 'Error icon should appear next to username field', });
      await expect(LoginPage.passwordErrorIcon).toBeDisplayed({ message: 'Error icon should appear next to password field', });

      await LoginPage.expectBorderToBeRed(LoginPage.inputUsername);
      await LoginPage.expectBorderToBeRed(LoginPage.inputPassword);

      await expect(LoginPage.errorMessage).toHaveText(errorText, { message: 'Error message should contain expected text', });
    });

    it('[ID 3] Login with invalid login', async () => {
      await LoginPage.setUserName(invalidUser);
      await expect(LoginPage.inputUsername).toHaveValue(invalidUser, { message: 'Username should be entered correctly', });

      await LoginPage.setPwd(USERS.standard.password);
      await expect(LoginPage.inputPassword).toHaveValue(USERS.standard.password, { message: 'Password should be entered correctly', });
      await expect(LoginPage.inputPassword).toHaveAttribute('type', 'password', { message: 'Password should be represented as dots', });

      await LoginPage.clickLogin();

      await expect(LoginPage.usernameErrorIcon).toBeDisplayed({ message: 'Error icon should appear next to username field', });
      await expect(LoginPage.passwordErrorIcon).toBeDisplayed({ message: 'Error icon should appear next to password field', });

      await LoginPage.expectBorderToBeRed(LoginPage.inputUsername);
      await LoginPage.expectBorderToBeRed(LoginPage.inputPassword);

      await expect(LoginPage.errorMessage).toHaveText(errorText, { message: 'Error message should contain expected text' });
    });
  });

  describe('Logout scenario', () => {
    beforeEach(async () => {
      await loginAsStandardUser();
      await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'User should be redirected to Products page' });
    });

    it('[ID 4] Logout', async () => {
      await InventoryPage.sidebar.open();

      await expect(InventoryPage.sidebar.allItemsLink).toBeDisplayed({ message: 'All Items should be visible' });
      await expect(InventoryPage.sidebar.aboutLink).toBeDisplayed({ message: 'About should be visible' });
      await expect(InventoryPage.sidebar.logoutLink).toBeDisplayed({ message: 'Logout should be visible' });
      await expect(InventoryPage.sidebar.resetStateLink).toBeDisplayed({ message: 'Reset App State should be visible' });

      await InventoryPage.sidebar.clickLogout();

      await expect(LoginPage.btnLogin).toBeDisplayed({ message: 'Should be redirected to Login page' });
      await expect(LoginPage.inputUsername).toHaveValue('', { message: 'Username field is empty' });
      await expect(LoginPage.inputPassword).toHaveValue('', { message: 'Password field is empty' });
    });
  });
});