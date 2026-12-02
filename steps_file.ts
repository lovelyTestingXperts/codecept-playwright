// in this file you can append custom step methods to 'I' object
import { actor } from 'codeceptjs';
import config from './config/index';
import { routes } from './config/routes';

const DAILY_REWARD_CLOSE_BTN =
  '//div[contains(@class, "fixed") and contains(@class, "z-50")][contains(., "DAILY VISITOR REWARD") or contains(., "Daily GoCoins")]//button';

export default function () {
  return actor({
    async dismissDailyModal() {
      const count = await this.grabNumberOfVisibleElements(DAILY_REWARD_CLOSE_BTN);
      if (count > 0) {
        await this.click(DAILY_REWARD_CLOSE_BTN);
        await this.wait(0.5);
      }
    },

    async waitForAppReady(dismissRewardModal: boolean = true) {
      await this.waitForFunction(
        () =>
          Boolean(document.body) &&
          document.body.innerText.trim().length > 0 &&
          !document.body.innerText.includes('PREPARING YOUR SHOPPING EXPERIENCE'),
        config.timeoutsSec.loader
      );
      await this.wait(1);
      if (dismissRewardModal) {
        await this.dismissDailyModal();
      }
    },

    async waitForLocatorText(locator: string, text: string, timeoutMs: number = config.timeouts.navigation) {
      await this.usePlaywrightTo(`wait for "${text}" inside ${locator}`, async ({ page }) => {
        await page
          .locator(locator)
          .filter({ hasText: text })
          .first()
          .waitFor({ state: 'visible', timeout: timeoutMs });
      });
    },

    async waitForLocatorEnabled(locator: string, timeoutMs: number = config.timeouts.navigation) {
      await this.usePlaywrightTo(`wait for ${locator} to be enabled`, async ({ page }) => {
        const el = page.locator(locator).first();
        await el.waitFor({ state: 'visible', timeout: timeoutMs });
        const maxChecks = Math.ceil(timeoutMs / 500);
        for (let i = 0; i < maxChecks; i++) {
          if (!(await el.isDisabled())) return;
          await page.waitForTimeout(500);
        }
        throw new Error(`Element ${locator} remained disabled after ${timeoutMs}ms`);
      });
    },

    async selectRadixOption(triggerSelector: string, optionText: string) {
      await this.usePlaywrightTo(`select "${optionText}" from ${triggerSelector}`, async ({ page }) => {
        const trigger = page.locator(triggerSelector).first();
        await trigger.waitFor({ state: 'visible', timeout: config.timeouts.navigation });
        for (let i = 0; i < 40; i++) {
          if (!(await trigger.isDisabled())) break;
          await page.waitForTimeout(500);
        }
        await trigger.click();
        const option = page.getByRole('option', { name: optionText, exact: true }).first();
        await option.waitFor({ state: 'visible', timeout: config.timeouts.default });
        await option.click();
      });
      await this.wait(1);
    },

    async login(email: string = config.customer.email, password: string = config.customer.password) {
      await this.amOnPage(routes.auth.login);
      await this.waitForAppReady(false);
      await this.waitForElement('input[name="identifier"], input[type="email"]', config.timeoutsSec.default);
      await this.fillField('input[name="identifier"], input[type="email"]', email);
      await this.click('button:has-text("Continue")');
      await this.waitForElement('input[name="password"], input[type="password"]', config.timeoutsSec.default);
      await this.fillField('input[name="password"], input[type="password"]', password);
      await this.click('button:has-text("Continue")');
    }
  });
}
