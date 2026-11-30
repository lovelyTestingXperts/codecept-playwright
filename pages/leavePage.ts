const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';
import { leaveStatuses } from '../config/constants';

export default {
  // Common Buttons
  submitButton: 'button[type="submit"]',
  searchButton: '//button[contains(., "Search")] | button[type="submit"]',
  resetButton: '//button[contains(., "Reset")]',
  confirmDialogButton: '//div[contains(@class, "oxd-dialog-container-default")]//button[contains(@class, "oxd-button--secondary")] | //button[contains(., "Ok")] | //button[contains(., "Confirm")]',

  // Autocomplete
  autocompleteOption: '.oxd-autocomplete-dropdown .oxd-autocomplete-option span',

  // Add Leave Entitlement Locators
  entitlementEmployeeInput: '//label[text()="Employee Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  entitlementLeaveTypeSelect: '//label[text()="Leave Type"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  entitlementDaysInput: '//label[text()="Entitlement"]/ancestor::div[contains(@class, "oxd-input-group")]//input',

  // Assign Leave Locators
  assignEmployeeInput: '//label[text()="Employee Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  assignLeaveTypeSelect: '//label[text()="Leave Type"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  assignFromDateInput: '//label[text()="From Date"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  assignToDateInput: '//label[text()="To Date"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  assignCommentsTextarea: '//label[text()="Comments"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea',

  // Leave List Locators
  searchLeaveEmployeeInput: '//label[text()="Employee Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  searchFromDateInput: '//label[text()="From Date"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  searchToDateInput: '//label[text()="To Date"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  tableBody: '.oxd-table',
  tableCard: '.oxd-table-card',

  navigateToAddEntitlement() {
    I.amOnPage(routes.leave.addEntitlement);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.waitForElement(this.entitlementEmployeeInput, config.timeouts.default);
  },

  async addLeaveEntitlement(details: { employeeName: string; entitlementDays: string }) {
    this.navigateToAddEntitlement();

    // Select Employee Name (use first name for reliable autocomplete matching)
    const searchName = details.employeeName.split(' ')[0];
    I.fillField(this.entitlementEmployeeInput, searchName);
    I.waitForElement(this.autocompleteOption, config.timeouts.default);
    I.wait(1);
    I.click(this.autocompleteOption);

    // Select Leave Type
    I.click(this.entitlementLeaveTypeSelect);
    I.waitForElement('.oxd-select-dropdown', config.timeouts.short);
    I.click('(//div[@role="listbox"]//div[@role="option"])[2]');

    // Fill Entitlement Days
    I.fillField(this.entitlementDaysInput, details.entitlementDays);

    I.forceClick(this.submitButton);
    I.wait(2);

    // If confirmation modal appears for updating entitlement
    const modalCount = await I.grabNumberOfVisibleElements(this.confirmDialogButton);
    if (modalCount > 0) {
      I.click(this.confirmDialogButton);
      I.waitForInvisible(this.confirmDialogButton, config.timeouts.default);
    }

    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.wait(3);
  },

  navigateToAssignLeave() {
    I.wait(2);
    I.amOnPage(routes.leave.assignLeave);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.waitForElement(this.assignEmployeeInput, config.timeouts.default);
  },

  async assignLeave(details: { employeeName: string; fromDate: string; toDate: string; comments?: string }) {
    this.navigateToAssignLeave();

    // Fill Employee Name first so OrangeHRM loads employee-specific leave types
    const searchName = details.employeeName.split(' ')[0];
    I.fillField(this.assignEmployeeInput, searchName);
    I.waitForElement(this.autocompleteOption, config.timeouts.default);
    I.wait(1);
    I.click(this.autocompleteOption);

    // Wait for async leave types to populate for this employee
    I.wait(2);

    // Select Leave Type
    I.click(this.assignLeaveTypeSelect);
    I.waitForElement('.oxd-select-dropdown', config.timeouts.short);
    I.click('(//div[@role="listbox"]//div[@role="option"])[2]');

    // Fill From Date cleanly with Control+A and type
    I.click(this.assignFromDateInput);
    I.pressKey(['Control', 'a']);
    I.pressKey('Backspace');
    I.type(details.fromDate);

    // Fill To Date cleanly with Control+A and type
    I.click(this.assignToDateInput);
    I.pressKey(['Control', 'a']);
    I.pressKey('Backspace');
    I.type(details.toDate);

    // Fill Comments
    if (details.comments) {
      I.fillField(this.assignCommentsTextarea, details.comments);
    }

    I.forceClick(this.submitButton);
    I.wait(2);

    // If confirmation modal appears (e.g. Leave Balance Exceeded or Confirm Assignment)
    const modalCount = await I.grabNumberOfVisibleElements(this.confirmDialogButton);
    if (modalCount > 0) {
      I.click(this.confirmDialogButton);
      I.waitForInvisible(this.confirmDialogButton, config.timeouts.default);
    }

    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.wait(3); // Wait for save processing
  },

  navigateToLeaveList() {
    I.wait(2);
    I.amOnPage(routes.leave.leaveList);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.waitForElement(this.searchLeaveEmployeeInput, config.timeouts.default);
  },

  async searchAndVerifyLeave(employeeName: string, expectedStatus: string = leaveStatuses.scheduled) {
    this.navigateToLeaveList();

    // Remove the default 'Pending Approval' filter chip if present
    const chipCount = await I.grabNumberOfVisibleElements('.oxd-chip i');
    if (chipCount > 0) {
      I.click('.oxd-chip i');
      I.wait(1);
    }

    // Select 'Scheduled' in 'Show Leave with Status' dropdown
    I.click('//label[contains(text(), "Show Leave with Status")]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]');
    I.waitForElement('.oxd-select-dropdown', config.timeouts.short);
    I.click(`//div[@role="listbox"]//div[@role="option"][contains(., "${expectedStatus}")]`);
    I.pressKey('Escape');
    I.wait(1);

    // Employee Name autocomplete
    const searchName = employeeName.split(' ')[0];
    I.fillField(this.searchLeaveEmployeeInput, searchName);
    I.waitForElement(this.autocompleteOption, config.timeouts.default);
    I.wait(1);
    I.click(this.autocompleteOption);

    I.forceClick(this.searchButton);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.wait(2);

    I.waitForElement(this.tableBody, config.timeouts.default);
    I.see(employeeName, this.tableBody);
    if (expectedStatus) {
      I.see(expectedStatus, this.tableBody);
    }
  }
};
