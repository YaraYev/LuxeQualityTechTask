import { $ } from '@wdio/globals';

export default class SidebarComponent {
  get burgerButton() { return $('#react-burger-menu-btn'); }
  get closeButton() { return $('#react-burger-cross-btn'); }

  get allItemsLink() { return $('a[data-test="inventory-sidebar-link"]'); }
  get aboutLink() { return $('a[data-test="about-sidebar-link"]'); }
  get logoutLink() { return $('a[data-test="logout-sidebar-link"]'); }
  get resetStateLink() { return $('a[data-test="reset-sidebar-link"]'); }


  async open() { await this.burgerButton.click(); }
  async close() { await this.closeButton.click(); }
  async clickLogout() { await this.logoutLink.click(); }
}