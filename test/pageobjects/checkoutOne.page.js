import { $ } from '@wdio/globals';
import Page from './page.js';

export class CheckoutOnePage extends Page {

    get title() { return $('span[data-test="title"]'); }
    get inputFirstName() { return $('input[data-test="firstName"]'); }
    get inputLastName() { return $('input[data-test="lastName"]'); }
    get inputZipCode() { return $('input[data-test="postalCode"]'); }

    get continueBtn() { return $('[data-test="continue"]'); }


    async setFirstName(name) {
        await this.inputFirstName.setValue(name);
    }

    async setLastName(lastName) {
        await this.inputLastName.setValue(lastName);
    }

    async setZipCode(code) {
        await this.inputZipCode.setValue(code);
    }

    async clickContinue() {
        await this.continueBtn.click();
    }

}

export default new CheckoutOnePage();