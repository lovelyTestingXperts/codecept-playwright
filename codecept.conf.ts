import envConfig from './config/index';

export const config: CodeceptJS.MainConfig = {
  tests: './tests/*_test.ts',
  output: './output',
  retry: envConfig.execution.testRetries,
  helpers: {
    Playwright: {
      browser: 'chromium',
      url: envConfig.baseUrl,
      show: !envConfig.browser.headless,
      waitForNavigation: 'domcontentloaded',
      waitForTimeout: envConfig.timeouts.default,
      getPageTimeout: envConfig.timeouts.navigation,
      video: envConfig.browser.video,
      keepVideoForPassedTests: envConfig.browser.keepVideoOnPass,
      trace: envConfig.browser.trace,
      keepTraceForPassedTests: envConfig.browser.keepTraceOnPass
    }
  },
  include: {
    I: './steps_file.ts',
    homePage: './pages/homePage.ts',
    authPage: './pages/authPage.ts',
    storefrontPage: './pages/storefrontPage.ts',
    cartPage: './pages/cartPage.ts',
    checkoutPage: './pages/checkoutPage.ts',
    sellerOrderPage: './pages/sellerOrderPage.ts',
    customerOrderPage: './pages/customerOrderPage.ts',
    adminDashboardPage: './pages/adminDashboardPage.ts'
  },
  mocha: {
    reporter: 'mocha-multi-reporters',
    reporterOptions: {
      reporterEnabled: 'spec, mochawesome',
      mochawesomeReporterOptions: {
        reportDir: './output',
        reportFilename: 'mochawesome',
        html: true,
        json: true,
        overwrite: true
      }
    }
  },
  plugins: {
    screenshot: {
      enabled: true
    },
    retryFailedStep: {
      enabled: true,
      retries: envConfig.execution.stepRetries
    },
    junitReporter: {
      enabled: true,
      output: './output',
      outputName: 'junit-report.xml'
    }
  },
  noGlobals: true,
  name: 'codeceptjs',
  require: ['tsx/esm']
};
