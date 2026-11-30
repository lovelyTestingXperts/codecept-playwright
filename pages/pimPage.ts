const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export default {
  // Add Employee Locators
  addEmployeeButton: '//button[contains(., "Add")] | //a[contains(., "Add Employee")]',
  firstNameInput: 'input[name="firstName"]',
  middleNameInput: 'input[name="middleName"]',
  lastNameInput: 'input[name="lastName"]',
  employeeIdInput: '//label[text()="Employee Id"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  saveButton: 'button[type="submit"]',

  // Personal Details Locators
  personalDetailsTab: '//a[contains(@class, "orangehrm-tabs-item") and contains(., "Personal Details")]',
  otherIdInput: '//label[text()="Other Id"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  licenseInput: '//label[contains(text(), "License Number")]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  maritalStatusSelect: '//label[text()="Marital Status"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  genderMaleRadio: '//label[text()="Male"]//span | //label[text()="Male"]',
  savePersonalDetailsButton: '(//button[@type="submit"])[1]',

  // Document / Attachment Locators
  addAttachmentButton: '//h6[text()="Attachments"]/following-sibling::button | //div[contains(@class, "orangehrm-attachment")]//button[contains(., "Add")]',
  attachmentFileInput: '//div[contains(@class, "orangehrm-attachment")]//input[@type="file"] | input[type="file"]',
  attachmentCommentInput: '//div[contains(@class, "orangehrm-attachment")]//textarea',
  saveAttachmentButton: '//div[contains(@class, "orangehrm-attachment")]//button[@type="submit"]',

  // Job Locators
  jobTab: '//a[contains(@class, "orangehrm-tabs-item") and contains(., "Job")]',
  jobTitleSelect: '//label[text()="Job Title"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  subUnitSelect: '//label[text()="Sub Unit"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  locationSelect: '//label[text()="Location"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  employmentStatusSelect: '//label[text()="Employment Status"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  saveJobButton: 'button[type="submit"]',

  createEmployee(details: { firstName: string; middleName?: string; lastName: string; employeeId: string }) {
    I.amOnPage(routes.pim.addEmployee);
    I.waitForElement(this.firstNameInput, config.timeouts.default);

    I.fillField(this.firstNameInput, details.firstName);
    if (details.middleName) I.fillField(this.middleNameInput, details.middleName);
    I.fillField(this.lastNameInput, details.lastName);

    I.clearField(this.employeeIdInput);
    I.fillField(this.employeeIdInput, details.employeeId);

    I.click('//button[contains(., "Save")]');
    I.waitForElement(this.personalDetailsTab, config.timeouts.navigation);
    I.waitForInvisible('.oxd-loading-spinner', config.timeouts.loader);
    I.wait(2); // Wait for employee details REST call to populate fields
    I.seeInField(this.firstNameInput, details.firstName);
    I.seeInField(this.lastNameInput, details.lastName);
  },

  updatePersonalInformation(info: { otherId?: string; driversLicense?: string; maritalStatus?: string }) {
    I.waitForElement(this.personalDetailsTab, 15);

    if (info.otherId) {
      I.fillField(this.otherIdInput, info.otherId);
    }
    if (info.driversLicense) {
      I.fillField(this.licenseInput, info.driversLicense);
    }

    // Gender
    I.forceClick(this.genderMaleRadio);

    // Marital Status dropdown
    if (info.maritalStatus) {
      I.click(this.maritalStatusSelect);
      I.waitForElement('.oxd-select-dropdown', 5);
      I.click('(//div[@role="listbox"]//div[@role="option"])[2]');
    }

    I.forceClick(this.savePersonalDetailsButton);
    I.wait(2); // Wait for save confirmation
  },

  uploadEmployeeDocument(doc: { documentPath: string; comment?: string }) {
    I.waitForElement(this.addAttachmentButton, 15);
    I.forceClick(this.addAttachmentButton);
    I.waitForElement('.orangehrm-attachment form, .oxd-file-button', 15);

    I.attachFile(this.attachmentFileInput, doc.documentPath);
    I.wait(1);

    if (doc.comment) {
      I.fillField(this.attachmentCommentInput, doc.comment);
    }

    I.forceClick(this.saveAttachmentButton);
    I.wait(2); // Wait for attachment save
  },

  assignJobDetails(job: { jobTitle?: string; subUnit?: string; location?: string; employmentStatus?: string }) {
    I.waitForElement(this.jobTab, 15);
    I.forceClick(this.jobTab);
    I.wait(2);
    I.waitForInvisible('.oxd-loading-spinner', 25);
    I.waitForElement(this.jobTitleSelect, 15);

    // Job Title
    I.click(this.jobTitleSelect);
    I.waitForElement('.oxd-select-dropdown', 5);
    if (job.jobTitle) {
      try {
        I.click(`//div[@role="listbox"]//div[@role="option"][contains(., "${job.jobTitle}")]`);
      } catch {
        I.click('(//div[@role="listbox"]//div[@role="option"])[2]');
      }
    } else {
      I.click('(//div[@role="listbox"]//div[@role="option"])[2]');
    }

    // Sub Unit (Department)
    I.click(this.subUnitSelect);
    I.waitForElement('.oxd-select-dropdown', 5);
    I.click('(//div[@role="listbox"]//div[@role="option"])[2]');

    // Location
    I.click(this.locationSelect);
    I.waitForElement('.oxd-select-dropdown', 5);
    I.click('(//div[@role="listbox"]//div[@role="option"])[2]');

    // Employment Status
    I.click(this.employmentStatusSelect);
    I.waitForElement('.oxd-select-dropdown', 5);
    I.click('(//div[@role="listbox"]//div[@role="option"])[2]');

    I.forceClick(this.saveJobButton);
    I.wait(2); // Wait for job details save
  }
};
