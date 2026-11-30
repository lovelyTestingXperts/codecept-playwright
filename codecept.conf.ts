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
      waitForNavigation: 'commit',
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
    loginPage: './pages/loginPage.ts',
    navigationPage: './pages/navigationPage.ts',
    recruitmentPage: './pages/recruitmentPage.ts',
    candidateWorkflowPage: './pages/candidateWorkflowPage.ts',
    pimPage: './pages/pimPage.ts',
    directoryPage: './pages/directoryPage.ts',
    adminPage: './pages/adminPage.ts',
    leavePage: './pages/leavePage.ts',
    timePage: './pages/timePage.ts'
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
