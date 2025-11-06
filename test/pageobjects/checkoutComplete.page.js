import { $ } from '@wdio/globals';
import Page from './page.js';

export class CheckoutCompletePage extends Page {

    get title() { return $('span[data-test="title"]'); }
    get completeText() { return $('h2[data-test="complete-header"]'); }
    get backBtn() { return $('button[data-test="back-to-products"]'); }


    async clickBackHome() {
        await this.backBtn.click();
    }
}

export default new CheckoutCompletePage();