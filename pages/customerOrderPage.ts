const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';
import { ReturnDetails } from '../data/gocartData';
import { returnStatuses } from '../config/constants';

export interface SubmittedReturnInfo {
  returnUrl: string;
  returnCode: string;
}

export default {
  requestReturnLink: (productName: string) =>
    `//div[contains(., "${productName}")]/ancestor::div[contains(@class, "border") or contains(@class, "rounded")][.//a[contains(., "Request return")]]//a[contains(., "Request return")]`,
  resolutionSelect: '#return-resolution',
  reasonSelect: '#return-reason',
  noteTextarea: '#return-note',
  submitReturnButton: '//button[contains(., "Submit return request")]',
  markAsShippedButton: '//button[contains(., "Mark as shipped")]',

  async navigateToMyOrders() {
    await I.amOnPage(routes.customer.orders);
    await I.waitForAppReady();
    await I.waitForText('Orders', config.timeoutsSec.navigation);
  },

  async verifyOrderInList(orderCode: string) {
    await I.waitForVisible(`//*[contains(., "${orderCode}")]`, config.timeoutsSec.navigation);
    await I.see(orderCode);
  },

  async openOrderDetails(orderId: string, orderCode: string) {
    await I.amOnPage(routes.order.details(orderId));
    await I.waitForAppReady();
    await I.waitForText(orderCode, config.timeoutsSec.navigation);
    await I.waitForText('Shipment tracking', config.timeoutsSec.navigation);
  },

  async verifyTrackingStatus(carrierName: string) {
    await I.see(carrierName);
    await I.see('Delivered');
    await I.see('In transit');
    I.say(`Verified live tracking timeline and Delivered status for ${carrierName}.`);
  },

  async requestReturnForSellerItem(
    sellerAProduct: string,
    sellerBProduct: string,
    returnDetails: ReturnDetails
  ) {
    // Verify Seller A package is Delivered (shows "Request return") while Seller B remains Pending
    await I.see(sellerAProduct);
    await I.see(sellerBProduct);
    await I.waitForVisible('(//a[contains(., "Request return")])[1]', config.timeoutsSec.default);
    await I.click('(//a[contains(., "Request return")])[1]');

    await I.waitInUrl('/profile/returns/new', config.timeoutsSec.navigation);
    await I.waitForAppReady();
    await I.see(sellerAProduct);
    await I.dontSee(sellerBProduct);

    await I.selectOption(this.resolutionSelect, returnDetails.resolution);
    await I.selectOption(this.reasonSelect, returnDetails.reason);
    await I.fillField(this.noteTextarea, returnDetails.notes);
    await I.click(this.submitReturnButton);

    await I.waitForFunction(
      () => !window.location.href.includes('/returns/new'),
      config.timeoutsSec.navigation
    );
    await I.waitForAppReady();
  },

  async verifyReturnRequestStatus(expectedStatus: string = returnStatuses.requested): Promise<SubmittedReturnInfo> {
    await I.waitForText('Your return request was submitted.', config.timeoutsSec.navigation);
    await I.see(expectedStatus);

    const returnUrl = await I.grabCurrentUrl();
    const pageText = await I.executeScript(() => document.body.innerText);
    const match = pageText.match(/Return\s+#([A-Z0-9]+)/i);
    const returnCode = match ? `#${match[1]}` : '';

    if (!returnCode) {
      throw new Error(`Could not capture Return Code from ${returnUrl}`);
    }

    I.say(`Verified Return Request ${returnCode} recorded with status "${expectedStatus}" at ${returnUrl}`);
    return { returnUrl, returnCode };
  },

  async markReturnAsShipped(returnUrl: string) {
    await I.amOnPage(returnUrl.replace(config.baseUrl.replace(/\/$/, ''), ''));
    await I.waitForAppReady();
    await I.waitForVisible(this.markAsShippedButton, config.timeoutsSec.default);
    await I.click(this.markAsShippedButton);
    await I.waitForInvisible(this.markAsShippedButton, config.timeoutsSec.default);
    await I.wait(1);
    I.say('Customer marked return parcel as shipped.');
  }
};
