import { generateWorkflowData, recordSets } from '../data/recruitmentData';
import config from '../config/index';

Feature('End-to-End Recruitment to Employee Hiring Business Workflow');

Scenario('Execute complete recruitment, candidate onboarding, and hiring workflow [All 23 Steps]', async ({
  I,
  loginPage,
  navigationPage,
  recruitmentPage,
  candidateWorkflowPage,
  pimPage,
  directoryPage
}) => {
  const data = generateWorkflowData();

  // Step 1: Login as administrator
  I.say('Step 1: Login as administrator');
  loginPage.login(config.admin.username, config.admin.password);

  // Step 2: Navigate to Recruitment
  I.say('Step 2: Navigate to Recruitment');
  navigationPage.goToRecruitment();

  // Step 3, 4, 5: Create a new vacancy, Enter vacancy details, Assign a hiring manager
  I.say('Step 3-5: Create vacancy, enter details, and assign hiring manager');
  recruitmentPage.navigateToVacancies();
  await recruitmentPage.createVacancy(data.vacancy);

  // Step 6, 7: Add a candidate & Upload candidate resume
  I.say('Step 6-7: Add candidate and upload resume');
  recruitmentPage.navigateToCandidates();
  recruitmentPage.addCandidate({ ...data.candidate, vacancyName: data.vacancy.name });

  // Step 8: Validate candidate details
  I.say('Step 8: Validate candidate details');
  recruitmentPage.validateCandidateDetails(data.candidate.firstName, data.candidate.lastName, data.candidate.email);

  // Step 9: Search for the candidate
  I.say('Step 9: Search for the candidate');
  recruitmentPage.searchCandidate(data.candidate.firstName);
  recruitmentPage.openCandidateFromSearch(data.candidate.firstName);

  // Step 10: Shortlist the candidate
  I.say('Step 10: Shortlist the candidate');
  candidateWorkflowPage.shortlistCandidate(data.workflowNotes.shortlist);

  // Step 11: Schedule an interview
  I.say('Step 11: Schedule an interview');
  await candidateWorkflowPage.scheduleInterview({
    title: data.interview.title,
    interviewer: data.interview.interviewerSearch,
    date: data.interview.date,
    notes: data.interview.notes
  });

  // Step 12 & 13: Update interview status & Record interview feedback
  I.say('Step 12-13: Update interview status and record interview feedback');
  candidateWorkflowPage.recordInterviewFeedback(data.interview.feedback);

  // Step 14: Mark candidate as selected
  I.say('Step 14: Mark candidate as selected (Offer Job)');
  candidateWorkflowPage.markCandidateSelected(data.workflowNotes.jobOffer);

  // Step 15: Initiate hiring
  I.say('Step 15: Initiate hiring (Hire candidate)');
  candidateWorkflowPage.initiateHiring(data.workflowNotes.hiring);

  // Step 16 & 17: Create employee record & Assign employee ID
  I.say('Step 16-17: Navigate to PIM, create employee record, and assign employee ID');
  navigationPage.goToPIM();
  pimPage.createEmployee(data.employee);

  // Step 18: Update personal information
  I.say('Step 18: Update personal information');
  pimPage.updatePersonalInformation({
    otherId: data.employee.otherId,
    driversLicense: data.employee.driversLicense,
    maritalStatus: data.employee.maritalStatus
  });

  // Step 19: Upload employee documents
  I.say('Step 19: Upload employee verification documents');
  pimPage.uploadEmployeeDocument({
    documentPath: data.employee.documentPath,
    comment: data.employee.documentComment
  });

  // Step 20, 21, 22: Assign job details, Assign department and location, Configure employment details
  I.say('Step 20-22: Assign job details, department, location, and employment status');
  pimPage.assignJobDetails({
    jobTitle: data.employee.jobTitle,
    subUnit: data.employee.subUnit,
    location: data.employee.location,
    employmentStatus: data.employee.employmentStatus
  });

  // Step 23: Verify employee in employee directory
  I.say('Step 23: Verify employee in employee directory');
  navigationPage.goToDirectory();
  directoryPage.verifyEmployeeInDirectory(data.employee.firstName);
});
