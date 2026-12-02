const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';
import { orderStatuses } from '../config/constants';

export default {
  orderRow: (orderCode: string) => `//tr[contains(., "${orderCode}")]`,
  viewOrderBtn: (orderCode: string) => `//tr[contains(., "${orderCode}")]//button[contains(., "View")]`,
  dialogCombobox: '[role="dialog"] button[role="combobox"]',
  confirmUpdateBtn: '//button[contains(., "Confirm update")]',
  closeModalBtn: '[role="dialog"] button:has-text("Close")',

  async navigateToSellerDashboard(storeSlug: string) {
    await I.amOnPage(routes.seller.dashboard(storeSlug));
    await I.waitForAppReady(false);
    await I.waitForText('Seller Dashboard', config.timeoutsSec.navigation);
  },

  async navigateToSellerOrders(storeSlug: string) {
    await I.amOnPage(routes.seller.orders(storeSlug));
    await I.waitForAppReady(false);
    await I.waitForText('Orders', config.timeoutsSec.navigation);
  },

  async verifySellerOrderVisible(orderCode: string) {
    await I.waitForVisible(this.orderRow(orderCode), config.timeoutsSec.navigation);
    await I.see(orderCode);
    await I.see('Paid');
  },

  async openOrder(orderCode: string, sellerAProduct: string, sellerBProduct: string) {
    await I.waitForVisible(this.viewOrderBtn(orderCode), config.timeoutsSec.default);
    await I.click(this.viewOrderBtn(orderCode));
    await I.waitForVisible('[role="dialog"]', config.timeoutsSec.default);
    await I.see(orderCode, '[role="dialog"]');
    await I.see(sellerAProduct, '[role="dialog"]');
    await I.see('Stripe', '[role="dialog"]');
    // Cross-role check inside Seller A's order: Seller B's product must NOT be exposed
    await I.dontSee(sellerBProduct, '[role="dialog"]');
    I.say(`Opened Seller A order ${orderCode}; verified "${sellerAProduct}" present and "${sellerBProduct}" isolated.`);
  },

  async setPackageStatus(status: string) {
    await I.selectRadixOption(this.dialogCombobox, status);

    const confirmCount = await I.grabNumberOfVisibleElements(this.confirmUpdateBtn);
    if (confirmCount > 0) {
      await I.click(this.confirmUpdateBtn);
      await I.wait(1.5);
    }
  },

  async updateStatusToProcessing() {
    await this.setPackageStatus(orderStatuses.processing);
    await I.see(orderStatuses.processing, '[role="dialog"]');
    I.say('Seller A updated package preparation status to Processing.');
  },

  async markOrderAsHandedOffForShipment() {
    await this.setPackageStatus(orderStatuses.readyForHandoff);
    await this.setPackageStatus(orderStatuses.handedOff);
    await I.waitForText(orderStatuses.handedOff, config.timeoutsSec.default, '[role="dialog"]');
    await I.see(orderStatuses.handedOff, '[role="dialog"]');
    await I.click(this.closeModalBtn);
    await I.wait(1);
    I.say('Seller A handed off package to carrier logistics (status: Handed off).');
  },

  async validateCrossRoleIsolation(unownedStoreSlug: string) {
    await I.amOnPage(routes.seller.orders(unownedStoreSlug));
    await I.waitForAppReady(false);
    await I.waitForText('404', config.timeoutsSec.navigation);
    await I.see('Seller page not found');
    I.say(
      `Cross-role isolation verified: Seller A attempting to access unowned store "/store/${unownedStoreSlug}" receives 404.`
    );
  }
};
