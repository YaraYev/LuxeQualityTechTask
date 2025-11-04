import { $ } from '@wdio/globals';

export default class FooterComponent {
  get root() { return $('[data-test="footer"]'); }

  get twitterLink() { return $('[data-test="social-twitter"]'); }
  get facebookLink() { return $('[data-test="social-facebook"]'); }
  get linkedinLink() { return $('[data-test="social-linkedin"]'); }

  async clickTwitter() { await this.twitterLink.click(); }
  async clickFacebook() { await this.facebookLink.click(); }
  async clickLinkedin() { await this.linkedinLink.click(); }
}