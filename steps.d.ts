/// <reference types='codeceptjs' />
type steps_file = typeof import('./steps_file').default;
type homePage = typeof import('./pages/homePage').default;
type authPage = typeof import('./pages/authPage').default;
type storefrontPage = typeof import('./pages/storefrontPage').default;
type cartPage = typeof import('./pages/cartPage').default;
type checkoutPage = typeof import('./pages/checkoutPage').default;
type sellerOrderPage = typeof import('./pages/sellerOrderPage').default;
type customerOrderPage = typeof import('./pages/customerOrderPage').default;
type adminDashboardPage = typeof import('./pages/adminDashboardPage').default;

declare namespace CodeceptJS {
  interface SupportObject { I: I, current: any, homePage: homePage, authPage: authPage, storefrontPage: storefrontPage, cartPage: cartPage, checkoutPage: checkoutPage, sellerOrderPage: sellerOrderPage, customerOrderPage: customerOrderPage, adminDashboardPage: adminDashboardPage }
  interface Methods extends Playwright {}
  interface I extends ReturnType<steps_file> {}
  namespace Translation {
    interface Actions {}
  }
}
