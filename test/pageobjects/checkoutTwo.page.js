import { $ } from '@wdio/globals';
import Page from './page.js';

export class CheckoutTwoPage extends Page {

    get title() { return $('span[data-test="title"]'); }
    get productName() { return $('div[data-test="inventory-item-name"]'); }
    get itemTotal() { return $('div[data-test="subtotal-label"]'); }
    get finishBtn() { return $('button[data-test="finish"]'); }

    async getItemTotalValue() {
        const text = await this.itemTotal.getText();
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async clickFinish() {
        await this.finishBtn.click();
    }
}

export default new CheckoutTwoPage();