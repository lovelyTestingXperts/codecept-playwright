import { filePaths, workflowNotes, departments, employmentStatuses } from '../config/constants';

export interface RecruitmentWorkflowData {
  vacancy: {
    name: string;
    jobTitle: string;
    description: string;
    hiringManagerSearch: string;
    numberOfPositions: string;
  };
  candidate: {
    firstName: string;
    middleName: string;
    lastName: string;
    email: string;
    contactNumber: string;
    resumePath: string;
    keywords: string;
    notes: string;
  };
  interview: {
    title: string;
    interviewerSearch: string;
    date: string;
    time: string;
    feedback: string;
    notes: string;
  };
  workflowNotes: {
    shortlist: string;
    jobOffer: string;
    hiring: string;
  };
  employee: {
    firstName: string;
    middleName: string;
    lastName: string;
    employeeId: string;
    otherId: string;
    driversLicense: string;
    nationality: string;
    maritalStatus: string;
    gender: 'Male' | 'Female';
    documentPath: string;
    documentComment: string;
    jobTitle: string;
    subUnit: string;
    location: string;
    employmentStatus: string;
  };
}

export function generateWorkflowData(idSuffix: string = Date.now().toString().slice(-4)): RecruitmentWorkflowData {
  return {
    vacancy: {
      name: `QA Lead Automation ${idSuffix}`,
      jobTitle: 'QA Lead',
      description: 'Lead QA automation engineer position responsible for CodeceptJS and Playwright suites.',
      hiringManagerSearch: 'a',
      numberOfPositions: '2'
    },
    candidate: {
      firstName: `Alex${idSuffix}`,
      middleName: 'M',
      lastName: `Tester${idSuffix}`,
      email: `alex.tester${idSuffix}@example.com`,
      contactNumber: '+1-555-0199',
      resumePath: filePaths.sampleResume,
      keywords: 'CodeceptJS, Playwright, QA, Automation',
      notes: 'Strong candidate with extensive automation testing experience.'
    },
    interview: {
      title: `Technical Round 1 - ${idSuffix}`,
      interviewerSearch: 'a',
      date: '2026-12-05',
      time: '10:00 AM',
      feedback: workflowNotes.interviewFeedback,
      notes: workflowNotes.interviewNotes
    },
    workflowNotes: {
      shortlist: workflowNotes.shortlist,
      jobOffer: workflowNotes.jobOffer,
      hiring: workflowNotes.hiring
    },
    employee: {
      firstName: `Alex${idSuffix}`,
      middleName: 'M',
      lastName: `Tester${idSuffix}`,
      employeeId: `EMP${idSuffix}`,
      otherId: `OTH-${idSuffix}`,
      driversLicense: `DL-${idSuffix}`,
      nationality: 'American',
      maritalStatus: 'Single',
      gender: 'Male',
      documentPath: filePaths.sampleEmployeeDoc,
      documentComment: 'Signed Employment Contract and Identity Verification.',
      jobTitle: 'QA Lead',
      subUnit: departments.qualityAssurance,
      location: 'Texas R&D',
      employmentStatus: employmentStatuses.fullTimePermanent
    }
  };
}

export const recordSets: RecruitmentWorkflowData[] = [
  generateWorkflowData('901'),
  generateWorkflowData('902')
];
