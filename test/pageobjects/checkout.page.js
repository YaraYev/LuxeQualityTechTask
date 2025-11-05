import { $ } from '@wdio/globals';
import Page from './page.js';

export class CheckoutPage extends Page {

    get title() { return $('span[data-test="title"]') }
    get firstName() { return $('input[data-test="firstName"]') }
    get lastName() { return $('input[data-test="lastName"]') }
    get zipCode() { return $('input[data-test="postalCode"]') }


}

export default new CheckoutPage()