# GoCart Multi-Vendor E-Commerce Automation Suite

An enterprise-grade, scalable End-to-End automation framework built with **CodeceptJS**, **Playwright**, and **TypeScript** following the **Page Object Model (POM)** pattern.

Tested against [GoCart Multi-Vendor E-Commerce Platform](https://gocart.rakibhasansohag.com/).

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: v20 or v22 LTS
- **npm**: v10+

### 2. Installation
```bash
# Install dependencies
npm install

# Install Playwright browser engines (Chromium)
npx playwright install chromium
```

### 3. Environment Configuration
The project uses centralized configuration loaded from `.env`:
```bash
# Create local .env from example template
cp .env.example .env
```

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `BASE_URL` | `https://gocart.rakibhasansohag.com/` | Application base URL |
| `CUSTOMER_EMAIL` | `user@email.com` | Customer test account email |
| `CUSTOMER_PASSWORD` | `123456789` | Customer test account password |
| `SELLER_A_EMAIL` | `seller@email.com` | Seller A test account email |
| `SELLER_A_PASSWORD` | `123456789` | Seller A test account password |
| `SELLER_A_STORE_NAME` | `Srank` | Primary Seller A storefront name |
| `SELLER_A_STORE_SLUG` | `srank` | Primary Seller A storefront URL slug |
| `SELLER_A_PROFILE_ID` | `user_30S7DjMLpkKzoVplpjb8Pw6G51B` | Seller Admin financial ledger profile ID |
| `SELLER_B_EMAIL` | `seller@email.com` | Seller B test account email |
| `SELLER_B_PASSWORD` | `123456789` | Seller B test account password |
| `SELLER_B_STORE_NAME` | `lawyer` | Secondary Seller B storefront name |
| `SELLER_B_STORE_SLUG` | `lawyer` | Secondary Seller B storefront URL slug |
| `UNOWNED_STORE_SLUG` | `crafted-compass` | Unowned store slug for cross-role isolation check |
| `ADMIN_EMAIL` | `admin@email.com` | Administrator test account email |
| `ADMIN_PASSWORD` | `123456789` | Administrator test account password |
| `HEADLESS` | `true` | Run browser in headless mode (`false` for headed) |
| `DEFAULT_TIMEOUT` | `15000` | Element wait timeout (ms) |
| `NAVIGATION_TIMEOUT` | `45000` | Page navigation timeout (ms) |
| `RECORD_VIDEO` | `true` | Record video of test runs |
| `KEEP_VIDEO_ON_PASS` | `true` | Keep videos for passed tests |
| `RECORD_TRACE` | `true` | Record Playwright traces with snapshots |
| `KEEP_TRACE_ON_PASS` | `true` | Save traces for passed tests |
| `TEST_RETRIES` | `1` | Number of test scenario retries (`1` on CI) |
| `STEP_RETRIES` | `2` | Number of automatic retries for failed steps |

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests with step-by-step logs
npm run test:steps

# Run GoCart E2E 40-step multi-vendor test
npx codeceptjs run tests/gocart_e2e_test.ts --steps

# Run in headed browser mode
HEADLESS=false npm run test:steps
```

---

## 📋 Test Execution: 40-Step Multi-Vendor Workflow

The primary end-to-end scenario covers **40 sequentially validated steps** across **6 business lifecycle phases**:

```mermaid
flowchart TD
    subgraph Phase 1: Customer Auth & Product Discovery
        P1_1[1-2: Navigate & Verify Homepage]
        P1_2[3-4: Customer Login]
        P1_3[5-7: Browse Stores & Filter Seller A]
        P1_4[8: Variant Selection SKU & Stock]
        P1_1 --> P1_2 --> P1_3 --> P1_4
    end

    subgraph Phase 2: Multi-Vendor Shopping Cart
        P2_1[9: Add Seller A Product]
        P2_2[10-12: Navigate Seller B & Add Product]
        P2_3[13-14: Open Cart & Increase Qty]
        P2_4[15: Validate Multi-Vendor Calculations]
        P2_1 --> P2_2 --> P2_3 --> P2_4
    end

    subgraph Phase 3: Stripe Checkout Integration
        P3_1[16-18: Address & Shipping Selection]
        P3_2[19: Apply Coupon GOCART20]
        P3_3[20-22: Stripe 3DS Test Card 4242...]
        P3_4[23-24: Complete & Verify Order]
        P3_1 --> P3_2 --> P3_3 --> P3_4
    end

    subgraph Phase 4: Seller Fulfilment & Privacy Isolation
        P4_1[25-27: Switch to Seller A & Open Orders]
        P4_2[28-30: Set Processing & Add Tracking]
        P4_3[31: Mark Shipped & Verify Seller B Isolation]
        P4_1 --> P4_2 --> P4_3
    end

    subgraph Phase 5: Customer Partial Return
        P5_1[32-34: Switch to Customer & Inspect Order]
        P5_2[35-36: Submit Return for Seller A Item Only]
        P5_1 --> P5_2
    end

    subgraph Phase 6: Admin Financial Settlement
        P6_1[37-38: Switch to Admin & Review Dispute]
        P6_2[39-40: Process Refund & Reconcile Ledger]
        P6_1 --> P6_2
    end

    Phase 1: Customer Auth & Product Discovery --> Phase 2: Multi-Vendor Shopping Cart
    Phase 2: Multi-Vendor Shopping Cart --> Phase 3: Stripe Checkout Integration
    Phase 3: Stripe Checkout Integration --> Phase 4: Seller Fulfilment & Privacy Isolation
    Phase 4: Seller Fulfilment & Privacy Isolation --> Phase 5: Customer Partial Return
    Phase 5: Customer Partial Return --> Phase 6: Admin Financial Settlement
```

### Detailed Phase Breakdown:
1. **Phase 1: Customer Authentication & Product Discovery (Steps 1–8)**
   - Homepage validation, customer login, store browsing, Seller A filtering (category, price, rating), and variant selection (color, size, SKU, stock).
2. **Phase 2: Multi-Vendor Shopping Cart (Steps 9–15)**
   - Add Seller A item, navigate to Seller B, select variant, add Seller B item, open multi-vendor cart, increase Seller A quantity, and perform mathematical validation of subtotals, shipping, platform fees, discounts, and final payable amount.
3. **Phase 3: Checkout & External Payment Integration (Steps 16–24)**
   - Delivery address selection, shipping method confirmation, coupon application (`GOCART20`), Stripe test card input (`4242 4242 4242 4242`), payment processing, and order confirmation.
4. **Phase 4: Seller-Side Order Fulfilment & Isolation (Steps 25–31)**
   - Session switch to Seller A, order list inspection, order status updated to `Processing`, shipping carrier & tracking details attached (`FDX-*-EXP`), order marked as `Shipped`, and verification of strict cross-role privacy isolation (Seller A cannot see Seller B data).
5. **Phase 5: Customer Return & Refund Lifecycle (Steps 32–36)**
   - Session switch to Customer, order details inspection, tracking status verification, partial return request submitted exclusively for Seller A's item, and pending refund status verified.
6. **Phase 6: Admin Verification & Financial Reconciliation (Steps 37–40)**
   - Session switch to Administrator, locating customer order and dispute ticket, approving partial refund (`$240.00`), and verifying the financial settlement ledger (net seller payouts, platform commissions, and refund debits).

---

## 📊 Reporting, Tracing & Artifacts

All test outputs are centralized in the `./output/` directory:

### 1. Interactive HTML Report (Mochawesome)
- **Path**: `output/mochawesome.html`
- **Features**: Standalone HTML report containing charts, execution times, collapsible step logs, and test status filters.

### 2. CI/CD JUnit XML Report
- **Path**: `output/junit-report.xml`
- **Features**: Standard XML test results format compatible with GitHub Actions, Jenkins, GitLab CI, and test management dashboards.

### 3. Playwright Tracing (`output/trace/`)
Playwright traces record complete DOM snapshots, action timelines, network traffic, and console logs:
- **Inspect Traces**:
  ```bash
  # View trace using Playwright Trace Viewer CLI
  npm run trace output/trace/<trace-file-name>.zip

  # Or open in browser via Playwright Trace Viewer web app
  # Drag and drop .zip file onto https://trace.playwright.dev
  ```

### 4. Video Recording (`output/videos/`)
- Test executions are recorded in full resolution `.webm` format.
- Video files are retained in `output/videos/`.

---

## 🔄 Retries Configuration

The framework implements a resilient two-tier retry strategy:
1. **Step-Level Retries (`retryFailedStep` plugin)**:
   - Configured with `retries: 2`.
   - Automatically handles transient DOM element re-renders, modal animations, or network latency without failing the scenario.
2. **Scenario-Level Retries (`retry` option)**:
   - Configured via `TEST_RETRIES` (defaults to `1` on CI and `0` locally).
   - Re-executes the scenario from scratch upon failure to mitigate external test environment flakiness.

---

## 🤖 CI/CD Pipeline (GitHub Actions)

The continuous integration pipeline is defined in [`.github/workflows/ci.yml`](file:///d:/learnings/codeceptjs/.github/workflows/ci.yml).

### Pipeline Workflow:
```mermaid
flowchart LR
    A[Trigger: Push / PR / Manual] --> B[Setup Node 22 & Cache]
    B --> C[Install Dependencies npm ci]
    C --> D[Install Playwright Chromium]
    D --> E[Execute E2E Tests npm run test:ci]
    E --> F[Publish GitHub Job Summary]
    E --> G[Upload Artifacts: Reports, Traces, Videos]
```

### Pipeline Features:
- **Triggers**: Automated on `push` or `pull_request` to `main` / `GO-CART`, and manual trigger via `workflow_dispatch`.
- **Reproducible Environment**: Runs on `ubuntu-latest` with `npm ci` and Node.js 22 LTS.
- **Headless Execution**: `HEADLESS: true` with automatic Playwright system dependencies installation (`npx playwright install --with-deps chromium`).
- **Resilience**: Configured with `TEST_RETRIES: 1` and `STEP_RETRIES: 2`.
- **Artifact Preservation**: Always uploads `./output/` (JUnit XML, Mochawesome HTML, Playwright traces `.zip`, failure screenshots, and videos) as a downloadable build artifact retained for 14 days.

---

## 📁 Repository Structure

```
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI/CD pipeline
├── config/
│   ├── index.ts                 # Centralized configuration & environment loader
│   ├── routes.ts                # Application routes and endpoints
│   └── constants.ts             # Order statuses, test card, payment methods, fees
├── data/
│   ├── index.ts                 # Centralized test data entrypoint
│   ├── gocartData.ts            # Dynamic test data generator & record sets
│   └── gocart_test_data.csv     # Multi-vendor CSV test datasets for manual testers
├── pages/
│   ├── homePage.ts              # Homepage & navigation Page Object
│   ├── authPage.ts              # Multi-role authentication & session Page Object
│   ├── storefrontPage.ts        # Store directory, filters & product details Page Object
│   ├── cartPage.ts              # Multi-vendor cart & math calculation Page Object
│   ├── checkoutPage.ts          # Address, coupon & Stripe sandbox payment Page Object
│   ├── sellerOrderPage.ts       # Seller fulfillment & cross-role isolation Page Object
│   ├── customerOrderPage.ts     # Customer order tracking & partial return Page Object
│   └── adminDashboardPage.ts    # Admin disputes, refund approval & settlements Page Object
├── tests/
│   └── gocart_e2e_test.ts       # Complete 40-Step Multi-Vendor E2E Workflow
├── codecept.conf.ts             # Main CodeceptJS & Playwright configuration
├── manual_test_guide.csv        # 40-Step master CSV manual testing sheet
├── MANUAL_TESTING_GUIDE.md      # Comprehensive manual testing handbook
├── package.json                 # Project dependencies & scripts
├── .env.example                 # Environment template
└── .gitignore                   # Git ignore file (includes .env)
```
