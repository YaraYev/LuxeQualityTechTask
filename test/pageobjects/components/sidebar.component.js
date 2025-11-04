import { $ } from '@wdio/globals';

export default class SidebarComponent {
  // кнопки
  get burgerButton() { return $('#react-burger-menu-btn'); }
  get closeButton() { return $('#react-burger-cross-btn'); }

  // корінь сайдбару
  //get root() { return $('.bm-menu-wrap'); }

  // пункти меню
  get allItemsLink() { return $('#inventory_sidebar_link'); }
  get aboutLink() { return $('#about_sidebar_link'); }
  get logoutLink() { return $('#logout_sidebar_link'); }
  get resetStateLink() { return $('#reset_sidebar_link'); }

  // дії (без expect)
  async open() { await this.burgerButton.click(); }
  async close() { await this.closeButton.click(); }
  async clickLogout() { await this.logoutLink.click(); }
}