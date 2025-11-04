import { expect } from '@wdio/globals';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';

describe('Footer', () => {
  const userName = 'standard_user';
  const password = 'secret_sauce';

  beforeEach(async () => {
    await LoginPage.open();
    await LoginPage.login(userName, password)
    await expect(InventoryPage.title).toBeDisplayed({ message: 'User should be redirected to Products page' });
    await InventoryPage.footer.root.scrollIntoView();
  });

  it('[ID 7] Footer links', async () => {
    const links = [
      { action: () => InventoryPage.footer.clickTwitter(), expectedUrl: 'https://x.com/saucelabs', label: 'Twitter' },
      { action: () => InventoryPage.footer.clickFacebook(), expectedUrl: 'https://www.facebook.com/saucelabs', label: 'Facebook' },
      { action: () => InventoryPage.footer.clickLinkedin(), expectedUrl: 'https://www.linkedin.com/company/sauce-labs/', label: 'LinkedIn' },
    ];

    for (const link of links) {
      const mainHandle = await browser.getWindowHandle();

      await link.action();

      await browser.switchWindow(link.expectedUrl);

      const url = await browser.getUrl();

      expect(url).toContain(link.expectedUrl);
      //console.log(`${link.label} link opened correctly → ${url}`);

      await browser.closeWindow();
      await browser.switchToWindow(mainHandle);
    }
  });
});