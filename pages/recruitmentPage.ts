const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';
import { candidateStatuses } from '../config/constants';

export default {
  // Navigation tabs
  vacanciesTab: '//a[contains(@class, "oxd-topbar-body-nav-tab-item") and contains(., "Vacancies")]',
  candidatesTab: '//a[contains(@class, "oxd-topbar-body-nav-tab-item") and contains(., "Candidates")]',
  addButton: '//button[contains(., "Add")]',
  submitButton: 'button[type="submit"]',
  searchButton: '//button[contains(., "Search")]',

  // Vacancy elements
  vacancyNameInput: '//label[text()="Vacancy Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  jobTitleSelect: '//label[text()="Job Title"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  descriptionInput: '//label[text()="Description"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea',
  hiringManagerInput: '//label[text()="Hiring Manager"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  positionsInput: '//label[text()="Number of Positions"]/ancestor::div[contains(@class, "oxd-input-group")]//input',

  // Candidate elements
  firstNameInput: 'input[name="firstName"]',
  middleNameInput: 'input[name="middleName"]',
  lastNameInput: 'input[name="lastName"]',
  candidateVacancySelect: '//label[text()="Vacancy"]/ancestor::div[contains(@class, "oxd-input-group")]//div[@class="oxd-select-text-input"]',
  emailInput: '//label[text()="Email"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  contactInput: '//label[text()="Contact Number"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  resumeFileInput: 'input[type="file"]',
  keywordsInput: '//label[text()="Keywords"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  notesInput: '//label[text()="Notes"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea',
  consentCheckbox: '.oxd-checkbox-input',

  // Candidate search elements
  searchCandidateInput: '//label[text()="Candidate Name"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  tableCard: '.oxd-table-card',

  navigateToVacancies() {
    I.amOnPage(routes.recruitment.vacancies);
    I.waitForElement(this.addButton, config.timeouts.default);
  },

  async createVacancy(details: { name: string; description: string; hiringManagerSearch: string; numberOfPositions?: string }) {
    I.click(this.addButton);
    I.waitForElement(this.vacancyNameInput, 15);

    // Vacancy Name
    I.fillField(this.vacancyNameInput, details.name);

    // Select Job Title (wait for async options to load)
    I.wait(2);
    I.click(this.jobTitleSelect);
    I.waitForElement('.oxd-select-dropdown', 5);
    I.click('(//div[@role="listbox"]//div[@role="option"])[2]');

    // Description
    if (details.description) {
      I.fillField(this.descriptionInput, details.description);
    }

    // Hiring Manager autocomplete (use active logged-in user to ensure valid session)
    let hm = details.hiringManagerSearch;
    try {
      const userText = await I.grabTextFrom('.oxd-userdropdown-name');
      if (userText && userText.trim()) {
        hm = userText.trim().split(' ')[0];
      }
    } catch (e) {
      // fallback to provided search
    }

    I.fillField(this.hiringManagerInput, hm);
    I.waitForElement('.oxd-autocomplete-dropdown .oxd-autocomplete-option span', 15);
    I.click('.oxd-autocomplete-dropdown .oxd-autocomplete-option span');
    I.wait(1);

    // Number of Positions
    if (details.numberOfPositions) {
      I.fillField(this.positionsInput, details.numberOfPositions);
    }

    // Save
    I.forceClick(this.submitButton);
    I.waitForElement('//h6[contains(., "Vacancy")]', 15);
    I.wait(2);
  },

  navigateToCandidates() {
    I.amOnPage(routes.recruitment.candidates);
    I.waitForElement(this.addButton, config.timeouts.default);
  },

  addCandidate(details: {
    firstName: string;
    middleName?: string;
    lastName: string;
    email: string;
    contactNumber?: string;
    resumePath?: string;
    keywords?: string;
    notes?: string;
    vacancyName?: string;
  }) {
    I.click(this.addButton);
    I.waitForElement(this.firstNameInput, 15);

    I.fillField(this.firstNameInput, details.firstName);
    if (details.middleName) I.fillField(this.middleNameInput, details.middleName);
    I.fillField(this.lastNameInput, details.lastName);

    // Select vacancy if provided or pick available
    I.wait(2);
    try {
      I.click(this.candidateVacancySelect);
      I.waitForElement('.oxd-select-dropdown', 5);
      if (details.vacancyName) {
        const optionByVacancy = `//div[@role="listbox"]//div[@role="option" and contains(., "${details.vacancyName}")]`;
        I.click(optionByVacancy);
      } else {
        I.click('(//div[@role="listbox"]//div[@role="option"])[2]');
      }
    } catch (e) {
      // Optional field fallback
    }

    I.fillField(this.emailInput, details.email);
    if (details.contactNumber) I.fillField(this.contactInput, details.contactNumber);

    // Upload Resume
    if (details.resumePath) {
      I.attachFile(this.resumeFileInput, details.resumePath);
    }

    if (details.keywords) I.fillField(this.keywordsInput, details.keywords);
    if (details.notes) I.fillField(this.notesInput, details.notes);

    // Consent checkbox
    I.click(this.consentCheckbox);

    // Save
    I.forceClick(this.submitButton);
    I.waitForElement('.orangehrm-recruitment-status, .orangehrm-header-container', 25);
    I.wait(2);
  },

  validateCandidateDetails(firstName: string, lastName: string, email: string) {
    I.see(firstName);
    I.see(lastName);
    I.see(candidateStatuses.initiated);
    I.seeInField(this.emailInput, email);
  },

  searchCandidate(candidateName: string) {
    this.navigateToCandidates();
    I.waitForElement(this.searchCandidateInput, 15);
    I.fillField(this.searchCandidateInput, candidateName);
    try {
      I.waitForElement('.oxd-autocomplete-dropdown .oxd-autocomplete-option span', 5);
      I.click('.oxd-autocomplete-dropdown .oxd-autocomplete-option span');
    } catch (e) {
      // If dropdown option already selected or settled
    }
    I.click(this.searchButton);
    I.waitForElement(this.tableCard, 15);
    I.see(candidateName, this.tableCard);
  },

  openCandidateFromSearch(candidateName: string) {
    I.waitForElement(this.tableCard, 15);
    I.forceClick(`(//div[contains(@class, "oxd-table-card")]//div[contains(., "${candidateName}")]//ancestor::div[contains(@class, "oxd-table-card")]//button[.//i[contains(@class, "bi-eye-fill")]])[1]`);
    I.waitForElement('.orangehrm-recruitment-status, .orangehrm-header-container', 20);
    I.wait(2);
  }
};
