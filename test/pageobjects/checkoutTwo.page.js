import { $ } from '@wdio/globals';
import Page from './page.js';

export class CheckoutTwoPage extends Page {

    get title() { return $('span[data-test="title"]') }
    get productName() { return $('div[data-test="inventory-item-name"]') }
    get itemTotal() { return $('[data-test="subtotal-label"]') }
    get finishBtn() { return $('button[data-test="finish"]') }

    async getItemTotalValue() {
        const text = await this.itemTotal.getText();  // "Item total: $29.99"
        return parseFloat(text.replace(/[^0-9.]/g, '')); // 29.99
    }

    async clickFinish() {
        await this.finishBtn.click()
    }
}

export default new CheckoutTwoPage()