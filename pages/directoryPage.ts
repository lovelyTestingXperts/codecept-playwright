const { I } = inject();
import config from '../config/index';

export default {
  // Locators
  employeeNameInput: '//label[text()="Employee Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  jobTitleSelect: '//label[text()="Job Title"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  locationSelect: '//label[text()="Location"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  searchButton: '//button[contains(., "Search")]',
  directoryCard: '.orangehrm-directory-card',

  searchDirectory(name?: string) {
    I.waitForElement(this.searchButton, config.timeouts.default);
    if (name) {
      I.fillField(this.employeeNameInput, name);
      I.wait(1.5);
      try {
        I.waitForElement('.oxd-autocomplete-dropdown .oxd-autocomplete-option span', config.timeouts.short);
        I.click('.oxd-autocomplete-dropdown .oxd-autocomplete-option span');
      } catch (e) {
        // If typed without needing dropdown click
      }
    }
    I.forceClick(this.searchButton);
    I.waitForElement(this.directoryCard, config.timeouts.default);
  },

  verifyEmployeeInDirectory(name: string) {
    this.searchDirectory(name);
    I.see(name, this.directoryCard);
  }
};
