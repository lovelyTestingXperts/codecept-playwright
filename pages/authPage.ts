const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export default {
  emailInput: 'input[name="identifier"], input[type="email"]',
  passwordInput: 'input[name="password"], input[type="password"]',
  continueButton: 'button:has-text("Continue")',

  // Instant demo role buttons rendered on /sign-in
  customerDemoBtn: '//button[contains(., "Shop and track orders")]',
  sellerDemoBtn: '//button[contains(., "Manage a store")]',
  adminDemoBtn: '//button[contains(., "Oversee the marketplace")]',
  signInReadySelector:
    '//button[contains(., "Shop and track orders")] | //input[@name="identifier" or @type="email"]',

  async navigateToSignIn() {
    await I.amOnPage(routes.auth.signIn);
    await I.waitForAppReady(false);
    await I.waitForVisible(this.signInReadySelector, config.timeoutsSec.navigation);
    await I.see('Try a demo account');
  },

  async login(email: string, password: string, roleLabel: string = 'Customer') {
    const currentUrl = await I.grabCurrentUrl();
    if (!currentUrl.includes('/sign-in')) {
      await I.amOnPage(routes.auth.signIn);
      await I.waitForAppReady(false);
    }
    await I.waitForVisible(this.signInReadySelector, config.timeoutsSec.navigation);

    const roleLower = roleLabel.toLowerCase();
    const demoBtn = roleLower.includes('admin')
      ? this.adminDemoBtn
      : roleLower.includes('seller')
        ? this.sellerDemoBtn
        : this.customerDemoBtn;

    const demoCount = await I.grabNumberOfVisibleElements(demoBtn);
    if (demoCount > 0) {
      await I.click(demoBtn);
    } else {
      await I.waitForVisible(this.emailInput, config.timeoutsSec.default);
      await I.fillField(this.emailInput, email);
      await I.click(this.continueButton);
      await I.waitForVisible(this.passwordInput, config.timeoutsSec.default);
      await I.fillField(this.passwordInput, password);
      await I.click(this.continueButton);
    }

    // Wait for Clerk sign-in transition and redirect away from /sign-in
    await I.usePlaywrightTo('wait for Clerk post-login redirect', async ({ page }) => {
      try {
        await page.waitForURL(u => !u.href.includes('/sign-in'), { timeout: 45000 });
      } catch (e) {
        // Retry clicking demo button once or complete standard email/password login
        if (page.url().includes('/sign-in')) {
          const emailField = page.locator(this.emailInput).first();
          if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
            await emailField.fill(email);
            await page.locator(this.continueButton).first().click();
            await page.locator(this.passwordInput).first().waitFor({ state: 'visible', timeout: 15000 });
            await page.locator(this.passwordInput).first().fill(password);
            await page.locator(this.continueButton).first().click();
            await page.waitForURL(u => !u.href.includes('/sign-in'), { timeout: 30000 });
          }
        }
      }
    });
    await I.waitForAppReady(true);
  },

  async verifyCustomerAuthenticated() {
    await I.waitForAppReady(true);
    const url = await I.grabCurrentUrl();
    if (url.includes('/sign-in')) {
      throw new Error(`Customer authentication failed; still on ${url}`);
    }
    await I.seeElement('//a[contains(@href, "/cart")]');
  },

  async verifySellerAuthenticated() {
    await I.waitForAppReady(false);
    await I.see('Seller Dashboard');
  },

  async verifyAdminAuthenticated() {
    await I.waitForAppReady(false);
    await I.see('Admin Dashboard');
  },

  async logout() {
    await I.executeScript(async () => {
      const w = window as unknown as { Clerk?: { signOut?: () => Promise<void> } };
      if (w.Clerk?.signOut) {
        await w.Clerk.signOut();
      }
      localStorage.clear();
      sessionStorage.clear();
    });
    await I.clearCookie();
    await I.amOnPage(routes.auth.signIn);
    await I.waitForAppReady(false);
    await I.waitForVisible(this.signInReadySelector, config.timeoutsSec.navigation);
  }
};
