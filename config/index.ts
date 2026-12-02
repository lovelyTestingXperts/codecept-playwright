import 'dotenv/config';

export interface AppConfig {
  baseUrl: string;
  customer: {
    email: string;
    password: string;
  };
  sellerA: {
    email: string;
    password: string;
    storeName: string;
    storeSlug: string;
    sellerId: string;
  };
  sellerB: {
    email: string;
    password: string;
    storeName: string;
    storeSlug: string;
    unownedStoreSlug: string;
  };
  admin: {
    email: string;
    password: string;
  };
  stripe: {
    cardNumber: string;
    expiry: string;
    cvc: string;
    zip: string;
  };
  timeouts: {
    short: number;
    default: number;
    loader: number;
    navigation: number;
  };
  timeoutsSec: {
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

const defaultTimeoutMs = Number(process.env.DEFAULT_TIMEOUT) || 15000;
const navigationTimeoutMs = Number(process.env.NAVIGATION_TIMEOUT) || 45000;
const shortTimeoutMs = 5000;
const loaderTimeoutMs = 25000;

export const config: AppConfig = {
  baseUrl: process.env.BASE_URL || 'https://gocart.rakibhasansohag.com/',
  customer: {
    email: process.env.CUSTOMER_EMAIL || 'user@email.com',
    password: process.env.CUSTOMER_PASSWORD || '123456789'
  },
  sellerA: {
    email: process.env.SELLER_A_EMAIL || 'seller@email.com',
    password: process.env.SELLER_A_PASSWORD || '123456789',
    storeName: process.env.SELLER_A_STORE_NAME || 'Srank',
    storeSlug: process.env.SELLER_A_STORE_SLUG || 'srank',
    sellerId: process.env.SELLER_A_PROFILE_ID || 'user_30S7DjMLpkKzoVplpjb8Pw6G51B'
  },
  sellerB: {
    email: process.env.SELLER_B_EMAIL || 'seller@email.com',
    password: process.env.SELLER_B_PASSWORD || '123456789',
    storeName: process.env.SELLER_B_STORE_NAME || 'lawyer',
    storeSlug: process.env.SELLER_B_STORE_SLUG || 'lawyer',
    unownedStoreSlug: process.env.UNOWNED_STORE_SLUG || 'crafted-compass'
  },
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@email.com',
    password: process.env.ADMIN_PASSWORD || '123456789'
  },
  stripe: {
    cardNumber: process.env.STRIPE_TEST_CARD || '4242424242424242',
    expiry: process.env.STRIPE_TEST_EXP || '12/28',
    cvc: process.env.STRIPE_TEST_CVC || '123',
    zip: process.env.STRIPE_TEST_ZIP || '90210'
  },
  timeouts: {
    short: shortTimeoutMs,
    default: defaultTimeoutMs,
    loader: loaderTimeoutMs,
    navigation: navigationTimeoutMs
  },
  timeoutsSec: {
    short: Math.ceil(shortTimeoutMs / 1000),
    default: Math.ceil(defaultTimeoutMs / 1000),
    loader: Math.ceil(loaderTimeoutMs / 1000),
    navigation: Math.ceil(navigationTimeoutMs / 1000)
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
