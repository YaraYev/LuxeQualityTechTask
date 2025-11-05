import { $ } from '@wdio/globals';
import Page from './page.js';

export class CheckoutOnePage extends Page {

    get title() { return $('span[data-test="title"]') }
    get inputFirstName() { return $('input[data-test="firstName"]') }
    get inputLastName() { return $('input[data-test="lastName"]') }
    get inputZipCode() { return $('input[data-test="postalCode"]') }

    get continueBtn() { return $('[data-test="continue"]') }


    async setFirstName(name) {
        this.inputFirstName.setValue(name)
    }

    async setLastName(lastName) {
        this.inputLastName.setValue(lastName)
    }

    async setZipCode(code) {
        this.inputZipCode.setValue(code)
    }

    async clickContinue() {
        this.continueBtn.click()
    }

}

export default new CheckoutOnePage()