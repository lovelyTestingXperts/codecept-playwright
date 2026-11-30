# OrangeHRM Automated End-to-End Test Suite

An enterprise-grade, scalable End-to-End automation framework built with **CodeceptJS**, **Playwright**, and **TypeScript** following the **Page Object Model (POM)** pattern.

Tested against [OrangeHRM Open Source Demo](https://opensource-demo.orangehrmlive.com/).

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
| `BASE_URL` | `https://opensource-demo.orangehrmlive.com/` | Application base URL |
| `ADMIN_USERNAME` | `Admin` | Default admin username |
| `ADMIN_PASSWORD` | `admin123` | Default admin password |
| `HEADLESS` | `true` | Run browser in headless mode (`false` for headed) |
| `DEFAULT_TIMEOUT` | `15000` | Element wait timeout (ms) |
| `NAVIGATION_TIMEOUT` | `30000` | Page navigation timeout (ms) |
| `RECORD_VIDEO` | `true` | Record video of test runs |
| `KEEP_VIDEO_ON_PASS` | `true` | Keep videos for passed tests |
| `RECORD_TRACE` | `true` | Record Playwright traces with snapshots |
| `KEEP_TRACE_ON_PASS` | `true` | Save traces for passed tests |
| `TEST_RETRIES` | `0` | Number of test scenario retries (1 on CI) |
| `STEP_RETRIES` | `2` | Number of automatic retries for failed steps |

---

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests with detailed step logs
npm run test:steps

# Run specific test suite
npx codeceptjs run tests/admin_leave_timesheet_e2e_test.ts --steps
npx codeceptjs run tests/recruitment_to_hire_e2e_test.ts --steps
npx codeceptjs run tests/orangehrm_test.ts --steps

# Run in headed browser mode
HEADLESS=false npm run test:steps
```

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
- Test executions are recorded in `.webm` format.
- Video files are retained in `output/videos/`.

---

## 🔄 Retries Configuration

The framework implements a resilient two-tier retry strategy:
1. **Step-Level Retries (`retryFailedStep` plugin)**:
   - Configured with `retries: 2`.
   - Automatically handles transient DOM element re-renders, Vue loader overlays, or network latency without failing the scenario.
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
- **Triggers**: Automated on `push` or `pull_request` to `main` / `master`, and manual trigger via `workflow_dispatch`.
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
│   ├── routes.ts                # Application routes and module breadcrumbs
│   └── constants.ts             # Statuses, workflow notes, file paths, departments
├── data/
│   ├── index.ts                 # Centralized test data entrypoint
│   ├── recruitmentData.ts       # Recruitment workflow data & dynamic generator
│   ├── adminLeaveTimeData.ts    # Admin, Leave & Time data & dynamic generator
│   ├── test_data_records.csv    # TC_E2E_01 CSV test data record sets
│   ├── admin_leave_time_records.csv # TC_E2E_02 CSV test data record sets
│   ├── sample_resume.txt        # Sample resume attachment
│   └── sample_employee_doc.txt  # Sample employee verification document
├── pages/
│   ├── loginPage.ts             # Authentication Page Object
│   ├── navigationPage.ts        # Module navigation Page Object
│   ├── recruitmentPage.ts       # Vacancy & candidate Page Object
│   ├── candidateWorkflowPage.ts # Shortlist, interview, offer, hire Page Object
│   ├── pimPage.ts               # Employee onboarding & job details Page Object
│   ├── adminPage.ts             # Job titles, skills & user provisioning Page Object
│   ├── leavePage.ts             # Leave entitlements & assignment Page Object
│   ├── timePage.ts              # Customers registry Page Object
│   └── directoryPage.ts         # Employee directory Page Object
├── tests/
│   ├── recruitment_to_hire_e2e_test.ts      # TC_E2E_01 (23 Steps)
│   ├── admin_leave_timesheet_e2e_test.ts    # TC_E2E_02 (21 Steps)
│   └── orangehrm_test.ts                    # Login & navigation smoke tests
├── codecept.conf.ts             # Main CodeceptJS & Playwright configuration
├── manual_test_guide.csv        # Master CSV test steps sheet for manual testers
├── MANUAL_TESTING_GUIDE.md      # Comprehensive manual testing handbook
├── package.json                 # Project dependencies & scripts
├── .env.example                 # Environment template
└── .gitignore                   # Git ignore file (includes .env)
```
