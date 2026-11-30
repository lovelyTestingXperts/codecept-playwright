import { generateAdminLeaveTimeData, adminLeaveTimeRecordSets } from '../data/adminLeaveTimeData';
import config from '../config/index';
import { leaveStatuses } from '../config/constants';

Feature('Enterprise Administration, System Security, Leave Allocation & Time Management E2E Workflow');

Scenario('Execute cross-module Enterprise Admin, User Provisioning, Leave Lifecycle, and Time Management workflow', async ({
  I,
  loginPage,
  navigationPage,
  adminPage,
  pimPage,
  leavePage,
  timePage
}) => {
  const data = generateAdminLeaveTimeData();

  // Step 1: Login as Administrator
  I.say('Step 1: Login as administrator');
  loginPage.login(config.admin.username, config.admin.password);

  // Step 2: Navigate to Admin module
  I.say('Step 2: Navigate to Admin module');
  navigationPage.goToAdmin();

  // Step 3 & 4: Configure enterprise Job Title and verify
  I.say('Step 3-4: Create new enterprise Job Title and verify in Job Titles registry');
  adminPage.createJobTitle(data.job);

  // Step 5 & 6: Configure enterprise Qualification Skill and verify
  I.say('Step 5-6: Create new enterprise Skill under Qualifications and verify');
  adminPage.createSkill(data.skill);

  // Step 7 & 8: Navigate to PIM and create employee record
  I.say('Step 7-8: Navigate to PIM and onboard new employee');
  navigationPage.goToPIM();
  pimPage.createEmployee(data.employee);

  // Step 9: Assign Job Details to employee
  I.say('Step 9: Assign enterprise Job Title, Sub Unit, and Employment Status');
  pimPage.assignJobDetails({
    jobTitle: data.job.title,
    subUnit: data.employee.subUnit,
    employmentStatus: data.employee.employmentStatus
  });

  // Step 10 & 11: Navigate to Admin -> User Management and provision System User
  I.say('Step 10-11: Provision System User credentials linked to employee');
  navigationPage.goToAdmin();
  adminPage.createSystemUser({
    role: data.user.role,
    employeeName: `${data.employee.firstName} ${data.employee.lastName}`,
    username: data.user.username,
    password: data.user.password
  });

  // Step 12: Search, filter and verify the provisioned System User
  I.say('Step 12: Search and verify the provisioned System User in the Security table');
  adminPage.searchAndVerifyUser(data.user.username, data.user.role);

  // Step 13 & 14: Navigate to Leave -> Entitlements and allocate leave balance
  I.say('Step 13-14: Allocate leave entitlement days to the employee');
  navigationPage.goToLeave();
  await leavePage.addLeaveEntitlement({
    employeeName: `${data.employee.firstName} ${data.employee.lastName}`,
    entitlementDays: data.leave.entitlementDays
  });

  // Step 15 & 16: Assign scheduled leave for the employee
  I.say('Step 15-16: Assign scheduled leave dates and comments for the employee');
  await leavePage.assignLeave({
    employeeName: `${data.employee.firstName} ${data.employee.lastName}`,
    fromDate: data.leave.fromDate,
    toDate: data.leave.toDate,
    comments: data.leave.comments
  });

  // Step 17 & 18: Search and verify the leave record in Leave List
  I.say('Step 17-18: Verify scheduled leave in Leave List');
  await leavePage.searchAndVerifyLeave(`${data.employee.firstName} ${data.employee.lastName}`, leaveStatuses.scheduled);

  // Step 19, 20 & 21: Navigate to Time module, create and verify Enterprise Customer
  I.say('Step 19-21: Navigate to Time, onboard new Enterprise Customer, and verify');
  navigationPage.goToTime();
  timePage.createCustomer(data.customer);
  timePage.verifyCustomerInList(data.customer.name);
});
