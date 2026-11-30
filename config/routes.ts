export const routes = {
  auth: {
    login: '/web/index.php/auth/login'
  },
  dashboard: {
    index: '/web/index.php/dashboard/index'
  },
  admin: {
    users: '/web/index.php/admin/viewSystemUsers',
    jobTitles: '/web/index.php/admin/viewJobTitleList',
    skills: '/web/index.php/admin/viewSkills'
  },
  pim: {
    employeeList: '/web/index.php/pim/viewEmployeeList',
    addEmployee: '/web/index.php/pim/addEmployee'
  },
  recruitment: {
    candidates: '/web/index.php/recruitment/viewCandidates',
    vacancies: '/web/index.php/recruitment/viewJobVacancy'
  },
  leave: {
    leaveList: '/web/index.php/leave/viewLeaveList',
    assignLeave: '/web/index.php/leave/assignLeave',
    addEntitlement: '/web/index.php/leave/addLeaveEntitlement'
  },
  time: {
    customers: '/web/index.php/time/viewCustomers',
    employeeTimesheets: '/web/index.php/time/viewEmployeeTimesheet'
  },
  directory: {
    index: '/web/index.php/directory/viewDirectory'
  }
};

export const modules = {
  admin: 'Admin',
  pim: 'PIM',
  leave: 'Leave',
  time: 'Time',
  recruitment: 'Recruitment',
  directory: 'Directory',
  dashboard: 'Dashboard'
};
