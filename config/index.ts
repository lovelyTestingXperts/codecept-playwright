import 'dotenv/config';

export interface AppConfig {
  baseUrl: string;
  admin: {
    username: string;
    password: string;
  };
  timeouts: {
    short: number;
    default: number;
    loader: number;
    navigation: number;
  };
  browser: {
    headless: boolean;
    video: boolean;
    keepVideoOnPass: boolean;
    trace: boolean;
    keepTraceOnPass: boolean;
  };
  execution: {
    testRetries: number;
    stepRetries: number;
  };
}

export const config: AppConfig = {
  baseUrl: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com/',
  admin: {
    username: process.env.ADMIN_USERNAME || 'Admin',
    password: process.env.ADMIN_PASSWORD || 'admin123'
  },
  timeouts: {
    short: 5000,
    default: Number(process.env.DEFAULT_TIMEOUT) || 15000,
    loader: 25000,
    navigation: Number(process.env.NAVIGATION_TIMEOUT) || 30000
  },
  browser: {
    headless: process.env.HEADLESS !== 'false',
    video: process.env.RECORD_VIDEO !== 'false',
    keepVideoOnPass: process.env.KEEP_VIDEO_ON_PASS !== 'false',
    trace: process.env.RECORD_TRACE !== 'false',
    keepTraceOnPass: process.env.KEEP_TRACE_ON_PASS === 'true'
  },
  execution: {
    testRetries: Number(process.env.TEST_RETRIES) || (process.env.CI ? 1 : 0),
    stepRetries: Number(process.env.STEP_RETRIES) || 2
  }
};

export default config;
