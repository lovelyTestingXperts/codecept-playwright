const { I } = inject();
import config from '../config/index';
import { candidateStatuses, workflowNotes } from '../config/constants';

export default {
  // Status container
  statusContainer: '.orangehrm-recruitment-status',
  submitButton: 'button[type="submit"]',

  // Workflow action buttons
  shortlistButton: '//button[contains(., "Shortlist")]',
  scheduleInterviewButton: '//button[contains(., "Schedule Interview")]',
  markInterviewPassedButton: '//button[contains(., "Mark Interview Passed")]',
  offerJobButton: '//button[contains(., "Offer Job")]',
  hireButton: '//button[contains(., "Hire")]',

  // Form fields
  notesTextarea: '//label[text()="Notes"]/ancestor::div[contains(@class, "oxd-input-group")]//textarea | //form//textarea',
  interviewTitleInput: '//label[text()="Interview Title"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  interviewerInput: '//label[text()="Interviewer"]/ancestor::div[contains(@class, "oxd-input-group")]//input',
  interviewDateInput: '//label[text()="Date"]/ancestor::div[contains(@class, "oxd-input-group")]//input',

  shortlistCandidate(notes: string = workflowNotes.shortlist) {
    I.waitForElement(this.shortlistButton, config.timeouts.default);
    I.forceClick(this.shortlistButton);
    I.waitForElement('form textarea', config.timeouts.default);
    I.fillField('form textarea', notes);
    I.forceClick(this.submitButton);
    I.waitForElement(this.scheduleInterviewButton, config.timeouts.navigation);
    I.waitForElement(this.statusContainer, config.timeouts.default);
    I.see(candidateStatuses.shortlisted, this.statusContainer);
  },

  async scheduleInterview(details: { title: string; interviewer: string; date: string; notes?: string }) {
    I.waitForElement(this.scheduleInterviewButton, config.timeouts.default);
    I.forceClick(this.scheduleInterviewButton);
    I.waitForElement(this.interviewTitleInput, config.timeouts.default);
    I.fillField(this.interviewTitleInput, details.title);

    // Interviewer autocomplete (use active logged-in user to ensure valid session)
    let interviewer = details.interviewer;
    try {
      const userText = await I.grabTextFrom('.oxd-userdropdown-name');
      if (userText && userText.trim()) {
        interviewer = userText.trim().split(' ')[0];
      }
    } catch (e) {
      // fallback
    }

    I.fillField(this.interviewerInput, interviewer);
    I.waitForElement('.oxd-autocomplete-dropdown .oxd-autocomplete-option span', config.timeouts.default);
    I.click('.oxd-autocomplete-dropdown .oxd-autocomplete-option span');
    I.wait(1);

    // Interview Date
    I.fillField(this.interviewDateInput, details.date);

    if (details.notes) {
      I.fillField('form textarea', details.notes);
    }

    I.forceClick(this.submitButton);
    I.waitForElement(this.markInterviewPassedButton, config.timeouts.navigation);
    I.waitForElement(this.statusContainer, config.timeouts.default);
    I.see(candidateStatuses.interviewScheduled, this.statusContainer);
  },

  recordInterviewFeedback(feedback: string = workflowNotes.interviewFeedback) {
    I.waitForElement(this.markInterviewPassedButton, config.timeouts.default);
    I.forceClick(this.markInterviewPassedButton);
    I.waitForElement('form textarea', config.timeouts.default);
    I.fillField('form textarea', feedback);
    I.forceClick(this.submitButton);
    I.waitForElement(this.offerJobButton, config.timeouts.navigation);
    I.waitForElement(this.statusContainer, config.timeouts.default);
    I.see(candidateStatuses.interviewPassed, this.statusContainer);
  },

  markCandidateSelected(notes: string = workflowNotes.jobOffer) {
    I.waitForElement(this.offerJobButton, config.timeouts.default);
    I.forceClick(this.offerJobButton);
    I.waitForElement('form textarea', config.timeouts.default);
    I.fillField('form textarea', notes);
    I.forceClick(this.submitButton);
    I.waitForElement(this.hireButton, config.timeouts.navigation);
    I.waitForElement(this.statusContainer, config.timeouts.default);
    I.see(candidateStatuses.jobOffered, this.statusContainer);
  },

  initiateHiring(notes: string = workflowNotes.hiring) {
    I.waitForElement(this.hireButton, config.timeouts.default);
    I.forceClick(this.hireButton);
    I.waitForElement('form textarea', config.timeouts.default);
    I.fillField('form textarea', notes);
    I.forceClick(this.submitButton);
    I.waitForElement(this.statusContainer, config.timeouts.navigation);
    I.see(candidateStatuses.hired, this.statusContainer);
  }
};
