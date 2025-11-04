import { $, $$ } from '@wdio/globals';
import Page from './page.js';

export class CartPage extends Page {
  // корінь списку
  //   get list() { return $('.cart_list'); }                             

  //   // елементи рядка
  //   get items() { return $$('.cart_item'); }                      
  //   get itemNames() { return $$('.cart_item [data-test="inventory-item-name"]'); }
  //   get quantities() { return $$('.cart_item [data-test="item-quantity"]'); }

  //   // кнопки
  //   get continueShoppingBtn() { return $('[data-test="continue-shopping"]'); }
  //   get checkoutBtn() { return $('[data-test="checkout"]'); }
  // cart.page.js
  get title() { return $('[data-test="title"]') }
  get productName() { return $('[data-test="inventory-item-name"]'); }

}

export default new CartPage()