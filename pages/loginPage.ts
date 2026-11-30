const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export default {
  // Elements / Locators
  usernameField: 'input[name="username"]',
  passwordField: 'input[name="password"]',
  submitButton: 'button[type="submit"]',
  forgotPasswordLink: '.orangehrm-login-forgot',
  alertContent: '.oxd-alert-content',
  headerProfileDropdown: '.oxd-userdropdown',
  topbarHeader: '.oxd-topbar-header',

  // Actions
  login(username: string = config.admin.username, password: string = config.admin.password) {
    I.amOnPage(routes.auth.login);
    I.waitForElement(this.usernameField, config.timeouts.navigation);
    I.fillField(this.usernameField, username);
    I.fillField(this.passwordField, password);
    I.click(this.submitButton);
    I.waitForElement(this.topbarHeader, config.timeouts.default);
    I.seeElement(this.headerProfileDropdown);
  },

  verifyLoginPage() {
    I.amOnPage(routes.auth.login);
    I.waitForElement(this.usernameField, config.timeouts.navigation);
    I.seeInTitle('OrangeHRM');
    I.see('Login');
    I.seeElement(this.usernameField);
    I.seeElement(this.passwordField);
    I.seeElement(this.submitButton);
  }
};
