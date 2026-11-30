const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export default {
  // Common Buttons
  addButton: '//button[contains(., "Add")]',
  submitButton: 'button[type="submit"]',
  searchButton: '//button[contains(., "Search")] | button[type="submit"]',
  resetButton: '//button[contains(., "Reset")]',

  // Job Title Form Locators
  jobTitleInput: '//label[text()="Job Title"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  jobDescriptionTextarea: '//label[text()="Job Description"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea',
  jobNoteTextarea: '//label[text()="Note"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea',

  // Skill Form Locators
  skillNameInput: '//label[text()="Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  skillDescriptionTextarea: '//label[text()="Description"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea',

  // System User Form Locators
  userRoleSelect: '//label[text()="User Role"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  userStatusSelect: '//label[text()="Status"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  employeeNameInput: '//label[text()="Employee Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  usernameInput: '//label[text()="Username"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  passwordInput: '(//input[@type="password"])[1]',
  confirmPasswordInput: '(//input[@type="password"])[2]',
  autocompleteOption: '.oxd-autocomplete-dropdown .oxd-autocomplete-option span',

  // Search User Locators
  searchUsernameInput: '//label[text()="Username"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  tableCard: '.oxd-table-card',
  tableBody: '.oxd-table',

  navigateToJobTitles() {
    I.amOnPage(routes.admin.jobTitles);
    I.waitForElement(this.tableBody, config.timeouts.default);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
  },

  createJobTitle(details: { title: string; description: string; notes?: string }) {
    this.navigateToJobTitles();
    I.waitForElement(this.addButton, config.timeouts.default);
    I.click(this.addButton);
    I.waitForElement(this.jobTitleInput, config.timeouts.default);

    I.fillField(this.jobTitleInput, details.title);
    I.fillField(this.jobDescriptionTextarea, details.description);
    if (details.notes) {
      I.fillField(this.jobNoteTextarea, details.notes);
    }

    I.forceClick(this.submitButton);
    I.waitForElement(this.tableBody, config.timeouts.loader);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.waitForElement(this.tableCard, config.timeouts.default);
    I.wait(2);
    I.see(details.title, this.tableBody);
  },

  navigateToSkills() {
    I.amOnPage(routes.admin.skills);
    I.waitForElement(this.tableBody, config.timeouts.default);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
  },

  createSkill(details: { name: string; description: string }) {
    this.navigateToSkills();
    I.waitForElement(this.addButton, config.timeouts.default);
    I.click(this.addButton);
    I.waitForElement(this.skillNameInput, config.timeouts.default);

    I.fillField(this.skillNameInput, details.name);
    I.fillField(this.skillDescriptionTextarea, details.description);

    I.forceClick(this.submitButton);
    I.waitForElement(this.tableBody, config.timeouts.loader);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.waitForElement(this.tableCard, config.timeouts.default);
    I.wait(2);
    I.see(details.name, this.tableBody);
  },

  navigateToSystemUsers() {
    I.amOnPage(routes.admin.users);
    I.waitForElement(this.tableBody, config.timeouts.default);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
  },

  createSystemUser(details: { role: 'Admin' | 'ESS'; employeeName: string; username: string; password: string }) {
    this.navigateToSystemUsers();
    I.waitForElement(this.addButton, config.timeouts.default);
    I.click(this.addButton);
    I.waitForElement(this.userRoleSelect, config.timeouts.default);

    // Select User Role
    I.click(this.userRoleSelect);
    I.waitForElement('.oxd-select-dropdown', config.timeouts.short);
    I.click(`//div[@role="listbox"]//div[@role="option"][contains(., "${details.role}")]`);

    // Employee Name autocomplete (use first name for reliable matching)
    const searchName = details.employeeName.split(' ')[0];
    I.fillField(this.employeeNameInput, searchName);
    I.waitForElement(this.autocompleteOption, config.timeouts.default);
    I.wait(1);
    I.click(this.autocompleteOption);

    // Select Status -> Enabled
    I.click(this.userStatusSelect);
    I.waitForElement('.oxd-select-dropdown', config.timeouts.short);
    I.click('//div[@role="listbox"]//div[@role="option"][contains(., "Enabled")]');

    // Fill Username and Password
    I.fillField(this.usernameInput, details.username);
    I.fillField(this.passwordInput, details.password);
    I.fillField(this.confirmPasswordInput, details.password);

    I.wait(1);
    I.forceClick(this.submitButton);
    I.waitForElement(this.tableBody, config.timeouts.loader);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.wait(2);
  },

  searchAndVerifyUser(username: string, expectedRole?: string) {
    this.navigateToSystemUsers();
    I.waitForElement(this.searchUsernameInput, config.timeouts.default);
    I.fillField(this.searchUsernameInput, username);
    I.click(this.searchButton);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.wait(2);

    I.waitForElement(this.tableCard, config.timeouts.default);
    I.see(username, this.tableCard);
    if (expectedRole) {
      I.see(expectedRole, this.tableCard);
    }
  }
};
