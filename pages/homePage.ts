const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export default {
  headerLogo: 'a:has-text("GoCart")',
  searchInput: 'input[placeholder*="Search" i]',
  storesLink: '//a[contains(., "Browse stores") or contains(@href, "/stores")]',
  signInLink: '//a[contains(., "Sign in") or contains(@href, "/sign-in")] | //button[contains(., "Sign in")]',
  cartIcon: '//a[contains(@href, "/cart")]',

  async navigateToHome() {
    await I.amOnPage(routes.home);
    await I.waitForAppReady();
  },

  async verifyHomepageElements() {
    await I.seeInTitle('GoCart');
    await I.waitForVisible(this.searchInput, config.timeoutsSec.default);
    await I.seeElement(this.searchInput);
    await I.seeElement(this.storesLink);
    await I.seeElement(this.cartIcon);
    await I.see('All Categories');
    await I.see('Super Deals');
  }
};
