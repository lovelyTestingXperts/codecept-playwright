export const filePaths = {
  sampleResume: 'data/sample_resume.txt',
  sampleEmployeeDoc: 'data/sample_employee_doc.txt'
};

export const candidateStatuses = {
  initiated: 'Application Initiated',
  shortlisted: 'Shortlisted',
  interviewScheduled: 'Interview Scheduled',
  interviewPassed: 'Interview Passed',
  jobOffered: 'Job Offered',
  hired: 'Hired'
};

export const leaveStatuses = {
  scheduled: 'Scheduled',
  pendingApproval: 'Pending Approval',
  taken: 'Taken'
};

export const workflowNotes = {
  shortlist: 'Candidate shortlisted based on resume evaluation and skill match.',
  interviewNotes: 'Technical framework architecture and automation assessment.',
  interviewFeedback: 'Candidate demonstrated exceptional problem solving and automation framework architecture skills. Passed.',
  jobOffer: 'Official employment offer letter issued to candidate.',
  hiring: 'Offer accepted. Initiating onboarding and employee profile creation.',
  leaveComments: 'Annual planned leave for automation sprint intermission.'
};

export const departments = {
  qualityAssurance: 'Quality Assurance',
  engineering: 'Engineering',
  technologyOperations: 'Technology Operations'
};

export const employmentStatuses = {
  fullTimePermanent: 'Full-Time Permanent'
};

export const userRoles = {
  admin: 'Admin' as const,
  ess: 'ESS' as const
};
