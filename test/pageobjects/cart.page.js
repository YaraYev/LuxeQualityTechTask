import { $, $$ } from '@wdio/globals';
import Page from './page.js';

export class CartPage extends Page {
  get title() { return $('span[data-test="title"]') }
  get productName() { return $('div[data-test="inventory-item-name"]'); }
  get checkout() { return $('button[data-test="checkout"]') }

  async clickCheckout() {
    await this.checkout.click()
  }

}

export default new CartPage()