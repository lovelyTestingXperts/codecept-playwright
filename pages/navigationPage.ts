const { I } = inject();
import config from '../config/index';
import { routes, modules } from '../config/routes';

export default {
  // Elements / Locators
  menuRecruitment: 'a[href*="/recruitment/viewRecruitmentModule"]',
  menuPIM: 'a[href*="/pim/viewPimModule"]',
  menuDirectory: 'a[href*="/directory/viewDirectory"]',
  menuAdmin: 'a[href*="/admin/viewAdminModule"]',
  menuLeave: 'a[href*="/leave/viewLeaveModule"]',
  menuTime: 'a[href*="/time/viewTimeModule"]',
  menuDashboard: 'a[href*="/dashboard/index"]',
  headerBreadcrumb: '.oxd-topbar-header-breadcrumb-module',

  // Actions
  goToAdmin() {
    I.amOnPage(routes.admin.users);
    I.waitForElement(this.headerBreadcrumb, config.timeouts.default);
    I.see(modules.admin, this.headerBreadcrumb);
  },

  goToLeave() {
    I.amOnPage(routes.leave.leaveList);
    I.waitForElement(this.headerBreadcrumb, config.timeouts.default);
    I.see(modules.leave, this.headerBreadcrumb);
  },

  goToTime() {
    I.amOnPage(routes.time.employeeTimesheets);
    I.waitForElement(this.headerBreadcrumb, config.timeouts.default);
    I.see(modules.time, this.headerBreadcrumb);
  },

  goToRecruitment() {
    I.amOnPage(routes.recruitment.candidates);
    I.waitForElement(this.headerBreadcrumb, config.timeouts.default);
    I.see(modules.recruitment, this.headerBreadcrumb);
  },

  goToPIM() {
    I.amOnPage(routes.pim.employeeList);
    I.waitForElement(this.headerBreadcrumb, config.timeouts.default);
    I.see(modules.pim, this.headerBreadcrumb);
  },

  goToDirectory() {
    I.amOnPage(routes.directory.index);
    I.waitForElement(this.headerBreadcrumb, config.timeouts.default);
    I.see(modules.directory, this.headerBreadcrumb);
  }
};
