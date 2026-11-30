import { workflowNotes, departments, employmentStatuses, userRoles } from '../config/constants';

export interface AdminLeaveTimeWorkflowData {
  job: {
    title: string;
    description: string;
    notes: string;
  };
  skill: {
    name: string;
    description: string;
  };
  employee: {
    firstName: string;
    lastName: string;
    employeeId: string;
    subUnit: string;
    employmentStatus: string;
  };
  user: {
    role: 'Admin' | 'ESS';
    username: string;
    password: string;
  };
  leave: {
    entitlementDays: string;
    fromDate: string;
    toDate: string;
    comments: string;
  };
  customer: {
    name: string;
    description: string;
  };
}

export function generateAdminLeaveTimeData(
  idSuffix: string = Math.floor(Math.random() * 89999 + 10000).toString()
): AdminLeaveTimeWorkflowData {
  return {
    job: {
      title: `Lead Automation Arch ${idSuffix}`,
      description: 'Senior enterprise automation architect driving quality engineering frameworks.',
      notes: 'Requires hands-on expertise with CodeceptJS, Playwright, and TypeScript.'
    },
    skill: {
      name: `Playwright Framework ${idSuffix}`,
      description: 'End-to-end modern browser automation using Playwright test engines.'
    },
    employee: {
      firstName: `Marcus${idSuffix}`,
      lastName: `Vance${idSuffix}`,
      employeeId: `EMP${idSuffix}`,
      subUnit: departments.qualityAssurance,
      employmentStatus: employmentStatuses.fullTimePermanent
    },
    user: {
      role: userRoles.admin,
      username: `marcus.vance.${idSuffix}`,
      password: 'Password@12345'
    },
    leave: {
      entitlementDays: '15.00',
      fromDate: '2026-15-12',
      toDate: '2026-17-12',
      comments: workflowNotes.leaveComments
    },
    customer: {
      name: `Global Cloud Tech ${idSuffix}`,
      description: 'Enterprise partner for continuous integration and automated testing systems.'
    }
  };
}

export const adminLeaveTimeRecordSets: AdminLeaveTimeWorkflowData[] = [
  generateAdminLeaveTimeData('91001'),
  generateAdminLeaveTimeData('91002'),
  generateAdminLeaveTimeData('91003')
];
