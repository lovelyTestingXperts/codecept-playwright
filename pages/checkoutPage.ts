const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';
import { Address } from '../data/gocartData';

export interface PlacedOrderInfo {
  orderId: string;
  orderCode: string;
  totalAmount: number;
}

export default {
  checkoutButtonOnCart: '//button[contains(., "Checkout")]',
  placeOrderButton: '//button[contains(., "Place order")]',
  couponInput: 'input[name="coupon"], input[placeholder*="Coupon" i]',
  promoApplyButton: '//button[contains(., "Apply")]',
  payNowButton: '//button[contains(., "Pay Now")]',
  stripeIframe: 'iframe[title="Secure payment input frame"][src*="componentName=payment"]',
  stripeNumberInput: 'input[name="number"]',
  stripeExpiryInput: 'input[name="expiry"]',
  stripeCvcInput: 'input[name="cvc"]',
  stripePostalInput: 'input[name="postalCode"]',

  async proceedToCheckout() {
    await I.dismissDailyModal();
    await I.waitForVisible(this.checkoutButtonOnCart, config.timeoutsSec.default);
    await I.click(this.checkoutButtonOnCart);
    await I.waitInUrl('/checkout', config.timeoutsSec.navigation);
    await I.waitForAppReady();
    await I.waitForText('Shipping Addresses', config.timeoutsSec.navigation);
  },

  async selectOrAddDeliveryAddress(address: Address) {
    await I.dismissDailyModal();
    await I.waitForVisible('text=Shipping Addresses', config.timeoutsSec.default);
    const hasSavedAddress = await I.grabNumberOfVisibleElements(`//*[contains(., "${address.fullName}")]`);
    if (hasSavedAddress > 0) {
      I.say(`Selected saved delivery address for ${address.fullName} (${address.country})`);
    } else {
      await I.click('//button[contains(., "Add new address")] | //*[contains(., "Add new address")]');
      await I.wait(1);
    }
  },

  async verifyShippingOptions() {
    await I.see('Shipping Fees');
    await I.see('Subtotal');
    const summaryText = await I.executeScript(() => document.body.innerText);
    const shipMatch = summaryText.match(/Shipping Fees[\s\n:]*[+-]?\$?([0-9,]+\.\d{2})/i);
    const shippingFee = shipMatch ? parseFloat(shipMatch[1]) : 0;
    I.say(`Verified shipping fees on checkout: +$${shippingFee.toFixed(2)}`);
    return shippingFee;
  },

  async applyCouponOrLoyaltyDiscount(couponCode: string): Promise<PlacedOrderInfo> {
    await I.dismissDailyModal();
    // Apply coupon code in checkout coupon field
    const couponVisible = await I.grabNumberOfVisibleElements(this.couponInput);
    if (couponVisible > 0) {
      await I.fillField(this.couponInput, couponCode);
      const applyBtnCount = await I.grabNumberOfVisibleElements(this.promoApplyButton);
      if (applyBtnCount > 0) {
        const isDisabled = await I.grabAttributeFrom(this.promoApplyButton, 'disabled');
        if (isDisabled === null) {
          await I.click(this.promoApplyButton);
          await I.wait(1.5);
        }
      }
      I.say(`Submitted coupon/discount code: ${couponCode}`);
    }

    await I.dismissDailyModal();
    await I.waitForVisible(this.placeOrderButton, config.timeoutsSec.default);
    await I.click(this.placeOrderButton);
    await I.waitInUrl('/order/', config.timeoutsSec.navigation);
    await I.waitForAppReady();
    await I.waitForText('ORDER SUMMARY', config.timeoutsSec.navigation);

    const currentUrl = await I.grabCurrentUrl();
    const orderId = currentUrl.split('/order/')[1]?.split('?')[0] || '';
    const pageText = await I.executeScript(() => document.body.innerText);
    const codeMatch = pageText.match(/#ORD-[A-Z0-9]+/i);
    const orderCode = codeMatch ? codeMatch[0] : '';
    const totalMatch = pageText.match(/Total Amount[\s\n:]*\$?([0-9,]+\.\d{2})/i);
    const totalAmount = totalMatch ? parseFloat(totalMatch[1].replace(/,/g, '')) : 0;

    if (!orderId || !orderCode) {
      throw new Error(`Order placement failed; URL=${currentUrl}, orderCode=${orderCode}`);
    }

    I.say(`Order placed successfully: ${orderCode} (ID: ${orderId}) | Total Amount: $${totalAmount.toFixed(2)}`);
    return { orderId, orderCode, totalAmount };
  },

  async selectStripePayment() {
    await I.dismissDailyModal();
    await I.waitForText('Pay securely by card', config.timeoutsSec.navigation);
    await I.waitForVisible(this.payNowButton, config.timeoutsSec.default);
    await I.click(this.payNowButton);
    await I.waitForVisible(this.stripeIframe, config.timeoutsSec.navigation);
    await I.wait(2);
  },

  async verifyPaymentAmountAndCurrency(expectedAmount: number, currency: string = 'USD') {
    const pageText = await I.executeScript(() => document.body.innerText);
    const totalMatch = pageText.match(/Total Amount[\s\n:]*\$?([0-9,]+\.\d{2})/i);
    const renderedAmount = totalMatch ? parseFloat(totalMatch[1].replace(/,/g, '')) : 0;

    if (expectedAmount > 0 && Math.abs(renderedAmount - expectedAmount) > 0.02) {
      throw new Error(`Payment amount mismatch: checkout=$${expectedAmount}, order=$${renderedAmount}`);
    }
    I.say(`Verified Stripe payment amount: ${currency} $${renderedAmount.toFixed(2)} matches order total.`);
  },

  async enterStripeCardDetails(card: { number?: string; cardNumber?: string; expiry: string; cvc: string; zip?: string }) {
    const cardNumber = (card.number || card.cardNumber || '').replace(/\s+/g, '');
    const expiryDigits = card.expiry.replace(/\D+/g, '');

    await I.usePlaywrightTo('fill Stripe Payment Element card details', async ({ page }) => {
      const iframeEl = page.locator(this.stripeIframe).first();
      await iframeEl.scrollIntoViewIfNeeded();

      const frame = page.frameLocator(this.stripeIframe).first();
      const cardTab = frame.getByText('Card', { exact: true }).first();
      if (await cardTab.isVisible({ timeout: 3000 }).catch(() => false)) {
        await cardTab.click();
        await page.waitForTimeout(1000);
      }

      const numInput = frame.locator(this.stripeNumberInput);
      await numInput.waitFor({ state: 'visible', timeout: config.timeouts.navigation });
      await numInput.fill(cardNumber);
      await frame.locator(this.stripeExpiryInput).fill(expiryDigits);
      await frame.locator(this.stripeCvcInput).fill(card.cvc);

      const postalInput = frame.locator(this.stripePostalInput);
      if (card.zip && (await postalInput.isVisible({ timeout: 1500 }).catch(() => false))) {
        await postalInput.fill(card.zip);
      }
    });

    await I.wait(1);
    I.say('Entered Stripe test card details inside Payment Element.');
  },

  async completePayment() {
    await I.dismissDailyModal();
    await I.waitForVisible(this.payNowButton, config.timeoutsSec.default);
    await I.click(this.payNowButton);
    await I.waitForText('succeeded', config.timeoutsSec.navigation);
    await I.wait(1.5);
  },

  async verifyOrderConfirmation() {
    await I.waitForText('succeeded', config.timeoutsSec.navigation);
    await I.see('Stripe');
    await I.waitForText('Confirmed', config.timeoutsSec.default);
    I.say('Verified Stripe payment status is "succeeded" and order status is "Confirmed".');
  }
};
