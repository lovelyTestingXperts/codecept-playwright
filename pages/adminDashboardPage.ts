const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';
import { shipmentStatuses, returnActionValues, returnStatuses } from '../config/constants';

export default {
  async navigateToAdminDashboard() {
    await I.amOnPage(routes.admin.dashboard);
    await I.waitForAppReady(false);
    await I.waitForText('Platform analytics', config.timeoutsSec.navigation);
  },

  async advanceShipmentTrackingToDelivered(orderCode: string, storeName: string) {
    await I.amOnPage(routes.admin.orders);
    await I.waitForAppReady(false);

    const rowLocator = `//tr[contains(., "${orderCode}") and contains(., "${storeName}")]`;
    await I.waitForVisible(rowLocator, config.timeoutsSec.navigation);

    const steps = [
      shipmentStatuses.receivedAtHub,
      shipmentStatuses.inTransit,
      shipmentStatuses.outForDelivery,
      shipmentStatuses.delivered
    ];

    for (let i = 0; i < steps.length; i++) {
      const status = steps[i];
      await I.selectRadixOption(`${rowLocator}//button[@role="combobox"]`, status);

      const confirmCount = await I.grabNumberOfVisibleElements('//button[contains(., "Confirm update")]');
      if (confirmCount > 0) {
        await I.click('//button[contains(., "Confirm update")]');
      }
      await I.waitForLocatorText(rowLocator, status, config.timeouts.navigation);
      // On final status ('Delivered'), the combobox is replaced by a static Delivered badge
      if (i < steps.length - 1) {
        await I.waitForLocatorEnabled(`${rowLocator}//button[@role="combobox"]`, config.timeouts.navigation);
      }
    }

    await I.see(shipmentStatuses.delivered, rowLocator);
    I.say(`Admin carrier logistics advanced ${storeName} shipment for ${orderCode} through In Transit to Delivered.`);
  },

  async locateCustomerOrder(orderCode: string, customerEmail: string) {
    await I.amOnPage(routes.admin.orders);
    await I.waitForAppReady(false);
    await I.waitForVisible(`//tr[contains(., "${orderCode}")]`, config.timeoutsSec.navigation);
    await I.see(orderCode);
    await I.see(customerEmail);
    await I.see('Paid');
    I.say(`Admin located order ${orderCode} for ${customerEmail} with Paid status.`);
  },

  async approveReturnForShipment(returnCode: string) {
    await I.amOnPage(routes.admin.returns);
    await I.waitForAppReady(false);

    const rowLocator = `//tr[contains(., "${returnCode}")]`;
    const statusCellLocator = `${rowLocator}//td[6]`;
    const selectLocator = `${rowLocator}//select`;
    await I.waitForVisible(rowLocator, config.timeoutsSec.navigation);
    await I.waitForLocatorText(statusCellLocator, returnStatuses.requested, config.timeouts.default);

    await I.selectOption(selectLocator, returnActionValues.approved);
    await I.wait(1.5);
    await I.waitForLocatorEnabled(selectLocator, config.timeouts.default);
    await I.waitForLocatorText(statusCellLocator, returnStatuses.approved, config.timeouts.default);

    await I.selectOption(selectLocator, returnActionValues.awaitingShipment);
    await I.wait(1.5);
    await I.waitForLocatorText(statusCellLocator, returnStatuses.awaitingShipment, config.timeouts.default);
    I.say(`Admin approved return ${returnCode} and moved status to Awaiting shipment.`);
  },

  async processReturnToRefunded(returnCode: string) {
    await I.amOnPage(routes.admin.returns);
    await I.waitForAppReady(false);

    const rowLocator = `//tr[contains(., "${returnCode}")]`;
    const statusCellLocator = `${rowLocator}//td[6]`;
    const selectLocator = `${rowLocator}//select`;
    await I.waitForVisible(selectLocator, config.timeoutsSec.navigation);

    const transitions = [
      { action: returnActionValues.received, expectedText: returnStatuses.received },
      { action: returnActionValues.refundPending, expectedText: returnStatuses.refundPending },
      { action: returnActionValues.refunded, expectedText: returnStatuses.refunded }
    ];

    for (const step of transitions) {
      await I.waitForLocatorEnabled(selectLocator, config.timeouts.default);
      await I.selectOption(selectLocator, step.action);
      await I.waitForLocatorText(statusCellLocator, step.expectedText, config.timeouts.navigation);
    }

    await I.see(returnStatuses.refunded, statusCellLocator);
    I.say(`Admin processed return ${returnCode} through to status: Refunded.`);
  },

  async verifyFinancialSettlementLedger(sellerProfileId: string, storeName: string) {
    await I.amOnPage(routes.admin.sellerProfile(sellerProfileId));
    await I.waitForAppReady(false);

    await I.waitForText('Financial statement', config.timeoutsSec.navigation);
    await I.see('Gross sales');
    await I.see('GoCart commission');
    await I.see('Refunds');
    await I.see('Seller payable');
    await I.see(storeName);

    const ledgerSummary = await I.executeScript(() => {
      const text = document.body.innerText;
      const start = text.indexOf('Financial statement');
      return start >= 0 ? text.slice(start, start + 650).replace(/\n+/g, ' | ') : '';
    });
    I.say(`Admin Seller Ledger Snapshot: ${ledgerSummary}`);

    await I.amOnPage(routes.admin.settlements);
    await I.waitForAppReady(false);
    await I.waitForText('Marketplace settlements', config.timeoutsSec.navigation);
    await I.see('Weekly payday batches');
    I.say('Verified Admin Settlements & Payday Batches console.');
  }
};
