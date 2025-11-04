import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import InventoryPage from '../pageobjects/inventory.page.js'


describe('Login', () => {
  const userName = 'standard_user';
  const password = 'secret_sauce';
  const inventoryTitle = 'Products';
  const invalidPwd = 'pwd123';
  const invalidUser = 'standarD_user';
  const errorText = 'Epic sadface: Username and password do not match any user in this service';

  // const config = {
  //   userName: 'standard_user',
  //   password: 'secret_sauce',
  //   inventoryTitle: 'Products',
  //   invalidPwd: 'pwd123',
  //   invalidUser: 'standarD_user',
  //   errorText: 'Epic sadface: Username and password do not match any user in this service'
  // }

  describe('Login scenarios', () => {

    beforeEach(async () => {
      await LoginPage.open(); // PRECONDITION
    });

    it('[ID 1] Valid login', async () => {
      await LoginPage.setUserName(userName);
      await expect(LoginPage.inputUsername).toHaveValue(userName, { message: 'Username should be entered correctly', });

      await LoginPage.setPwd(password);
      await expect(LoginPage.inputPassword).toHaveValue(password, { message: 'Password should be entered correctly', });
      await expect(LoginPage.inputPassword).toHaveAttribute('type', 'password', { message: 'Password should be represented as dots', });

      await LoginPage.clickLogin();

      await expect(InventoryPage.title).toBeDisplayed({ message: 'User should be redirected to Products page', });
      await expect(InventoryPage.title).toHaveText(inventoryTitle, { message: 'Products title should match expected text', });

      await expect(InventoryPage.cartLink).toBeDisplayed({ message: 'Cart icon should be visible after login', });

      // (необов’язково) Додаткові позитивні перевірки:
      // await expect(browser).toHaveUrlContaining('inventory', { message: 'URL should contain /inventory' });
      // await expect(InventoryPage.items).not.toBeElementsArrayOfSize(0, { message: 'Inventory list should not be empty' });
    });

    it('[ID 2] Login with invalid password', async () => {
      await LoginPage.setUserName(userName);
      await expect(LoginPage.inputUsername).toHaveValue(userName, { message: 'Username should be entered correctly', });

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

      await LoginPage.setPwd(invalidPwd);
      await expect(LoginPage.inputPassword).toHaveValue(invalidPwd, { message: 'Password should be entered correctly', });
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
      await LoginPage.open();
      await LoginPage.login(userName, password)
      await expect(InventoryPage.title).toBeDisplayed({ message: 'User should be redirected to Products page', });
    });

    it('[ID 4] Logout', async () => {
      await InventoryPage.sidebar.open();

      await expect(InventoryPage.sidebar.allItemsLink).toBeDisplayed({ message: 'All Items should be visible' });
      await expect(InventoryPage.sidebar.aboutLink).toBeDisplayed({ message: 'About should be visible' });
      await expect(InventoryPage.sidebar.logoutLink).toBeDisplayed({ message: 'Logout should be visible' });
      await expect(InventoryPage.sidebar.resetStateLink).toBeDisplayed({ message: 'Reset App State should be visible' });

      await InventoryPage.sidebar.clickLogout();

      await expect(LoginPage.btnLogin).toBeDisplayed({ message: 'Should be redirected to Login page' });
      await expect(LoginPage.inputUsername).toHaveValue('');
      await expect(LoginPage.inputPassword).toHaveValue('');
    });
  });
});