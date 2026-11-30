const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export default {
  // Buttons
  addButton: '//button[contains(., "Add")]',
  submitButton: 'button[type="submit"]',
  cancelButton: '//button[contains(., "Cancel")]',

  // Customer Form Locators
  customerNameInput: '//label[text()="Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  customerDescriptionTextarea: '//label[text()="Description"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea',

  // Tables
  tableBody: '.oxd-table',
  tableCard: '.oxd-table-card',

  navigateToCustomers() {
    I.amOnPage(routes.time.customers);
    I.waitForElement(this.tableBody, config.timeouts.default);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
  },

  createCustomer(details: { name: string; description?: string }) {
    this.navigateToCustomers();
    I.waitForElement(this.addButton, config.timeouts.default);
    I.click(this.addButton);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.waitForElement(this.customerNameInput, config.timeouts.default);

    I.fillField(this.customerNameInput, details.name);
    if (details.description) {
      I.fillField(this.customerDescriptionTextarea, details.description);
    }

    I.forceClick(this.submitButton);
    I.waitForElement(this.tableBody, config.timeouts.loader);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.wait(2);
    I.see(details.name, this.tableBody);
  },

  verifyCustomerInList(customerName: string) {
    this.navigateToCustomers();
    I.waitForElement(this.tableBody, config.timeouts.default);
    I.see(customerName, this.tableBody);
  }
};
