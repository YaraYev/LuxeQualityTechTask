import { $ } from '@wdio/globals';

export default class FooterComponent {
  get root() { return $('[data-test="footer"]'); }

  get xLink() { return $('a[data-test="social-twitter"]'); }
  get facebookLink() { return $('a[data-test="social-facebook"]'); }
  get linkedinLink() { return $('a[data-test="social-linkedin"]'); }

  async clickX() { await this.xLink.click(); }
  async clickFacebook() { await this.facebookLink.click(); }
  async clickLinkedin() { await this.linkedinLink.click(); }
}