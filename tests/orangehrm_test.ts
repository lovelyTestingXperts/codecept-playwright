import config from '../config/index';
import { routes, modules } from '../config/routes';

Feature('OrangeHRM Login and Dashboard');

Scenario('Verify login page elements', async ({ I }) => {
  I.amOnPage(routes.auth.login);
  I.waitForElement('input[name="username"]', config.timeouts.default);
  I.seeInTitle('OrangeHRM');
  I.see('Login');
  I.seeElement('input[name="username"]');
  I.seeElement('input[name="password"]');
  I.seeElement('button[type="submit"]');
});

Scenario('Verify failed login with invalid credentials', async ({ I }) => {
  I.amOnPage(routes.auth.login);
  I.waitForElement('input[name="username"]', config.timeouts.default);
  I.fillField('input[name="username"]', 'InvalidAdminUser');
  I.fillField('input[name="password"]', 'InvalidPassword123');
  I.forceClick('button[type="submit"]');
  I.waitForElement('.oxd-alert-content', config.timeouts.default);
  I.see('Invalid credentials', '.oxd-alert-content');
});

Scenario('Verify successful login with valid configured credentials', async ({ I }) => {
  I.login(config.admin.username, config.admin.password);
  I.waitForElement('.oxd-topbar-header-breadcrumb-module', config.timeouts.default);
  I.seeInCurrentUrl('/dashboard');
  I.see(modules.dashboard, '.oxd-topbar-header-breadcrumb-module');
  I.seeElement('.oxd-userdropdown');
});
