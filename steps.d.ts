/// <reference types='codeceptjs' />
type steps_file = typeof import('./steps_file').default;
type loginPage = typeof import('./pages/loginPage').default;
type navigationPage = typeof import('./pages/navigationPage').default;
type recruitmentPage = typeof import('./pages/recruitmentPage').default;
type candidateWorkflowPage = typeof import('./pages/candidateWorkflowPage').default;
type pimPage = typeof import('./pages/pimPage').default;
type directoryPage = typeof import('./pages/directoryPage').default;
type adminPage = typeof import('./pages/adminPage').default;
type leavePage = typeof import('./pages/leavePage').default;
type timePage = typeof import('./pages/timePage').default;

declare namespace CodeceptJS {
  interface SupportObject { I: I, current: any, loginPage: loginPage, navigationPage: navigationPage, recruitmentPage: recruitmentPage, candidateWorkflowPage: candidateWorkflowPage, pimPage: pimPage, directoryPage: directoryPage, adminPage: adminPage, leavePage: leavePage, timePage: timePage }
  interface Methods extends Playwright {}
  interface I extends ReturnType<steps_file> {}
  namespace Translation {
    interface Actions {}
  }
}
