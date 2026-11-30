# Manual Testing Guide: OrangeHRM End-to-End Business Workflows

This comprehensive testing handbook provides step-by-step test execution guides, user actions, input data, and expected verification checkpoints for the automated and manual end-to-end business workflows on **OrangeHRM** (`https://opensource-demo.orangehrmlive.com/`).

> **Spreadsheet Downloads (CSV Format for Manual Testers & Test Management Tools):**
> - **Master Test Steps Sheet (All Test Cases & Steps):** [manual_test_guide.csv](file:///d:/learnings/codeceptjs/manual_test_guide.csv)
> - **TC_E2E_01 Test Data Records (Recruitment & Onboarding):** [test_data_records.csv](file:///d:/learnings/codeceptjs/data/test_data_records.csv)
> - **TC_E2E_02 Test Data Records (Admin, Security, Leave & Time):** [admin_leave_time_records.csv](file:///d:/learnings/codeceptjs/data/admin_leave_time_records.csv)
>
> **Environment Configuration:**
> - Template: [.env.example](file:///d:/learnings/codeceptjs/.env.example)
> - Active Environment Configuration: [.env](file:///d:/learnings/codeceptjs/.env) *(git-ignored)*
> - Centralized Config Module: [config/index.ts](file:///d:/learnings/codeceptjs/config/index.ts) | [config/routes.ts](file:///d:/learnings/codeceptjs/config/routes.ts) | [config/constants.ts](file:///d:/learnings/codeceptjs/config/constants.ts)

---

## Table of Contents
1. [Test Case 1: TC_E2E_01 - Recruitment to Employee Onboarding & Directory Verification](#test-case-1-tc_e2e_01---recruitment-to-employee-onboarding--directory-verification)
2. [TC_E2E_01 Test Data Record Sets](#tc_e2e_01-test-data-record-sets)
3. [Test Case 2: TC_E2E_02 - Enterprise Admin, System Security, Leave Lifecycle & Time Registry](#test-case-2-tc_e2e_02---enterprise-admin-system-security-leave-lifecycle--time-registry)
4. [TC_E2E_02 Test Data Record Sets](#tc_e2e_02-test-data-record-sets)
5. [Video Recordings & Execution Artifacts](#video-recordings--execution-artifacts)

---

## Test Case 1: TC_E2E_01 - Recruitment to Employee Onboarding & Directory Verification

**Objective:** Validate the complete end-to-end recruitment lifecycle from creating a vacancy, applicant shortlisting, interview scheduling, hiring, employee record creation in PIM, personal and job detail configuration, through to employee directory search.

### Execution Steps (23 Steps)

| Step # | Step Name | Module / Screen | Action & Navigation Details | Test Data (Inputs) | Expected Verification |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Login as administrator** | Auth / Login | Navigate to `/web/index.php/auth/login`. Enter credentials and click `Login`. | `Username: Admin`<br>`Password: admin123` | Dashboard loads successfully; topbar user profile dropdown is visible. |
| **2** | **Navigate to Recruitment** | Navigation Sidebar | Click **Recruitment** on the left menu. | N/A | Recruitment module loads with **Candidates** tab active; breadcrumb shows `Recruitment`. |
| **3** | **Create a new vacancy** | Recruitment (Vacancies) | Click **Vacancies** tab on top navigation bar, then click **+ Add**. | N/A | Add Vacancy form opens. |
| **4** | **Enter vacancy details** | Recruitment (Add Vacancy) | Enter Vacancy Name, select Job Title from dropdown, enter Description, enter Number of Positions. | `Vacancy Name: QA Lead Automation {ID}`<br>`Job Title: QA Lead`<br>`Description: Lead QA automation engineer...`<br>`Positions: 2` | All fields accept values without formatting or validation errors. |
| **5** | **Assign a hiring manager** | Recruitment (Add Vacancy) | Type first name in Hiring Manager field, wait for autocomplete, select user, click **Save**. | `Hiring Manager: Active Admin/Manager Name` | Hiring manager is assigned; vacancy record saves successfully. |
| **6** | **Add a candidate** | Recruitment (Add Candidate) | Click **Candidates** tab, click **+ Add**. Enter names, select vacancy from Step 4, enter contact & notes, check Consent. | `First Name: Alex{ID}`<br>`Last Name: Tester{ID}`<br>`Vacancy: QA Lead Automation {ID}`<br>`Email: alex.tester{ID}@example.com` | Form fields populate accurately and link to the newly created vacancy. |
| **7** | **Upload candidate resume** | Recruitment (Add Candidate) | Click **Browse** under Resume, select document, click **Save**. | `File: data/sample_resume.txt` | File is uploaded; form submits and redirects to candidate application profile. |
| **8** | **Validate candidate details** | Candidate Profile | Verify candidate name, email, vacancy title, and application status. | N/A | Candidate details match input; status reads `Status: Application Initiated`. |
| **9** | **Search for the candidate** | Recruitment (Candidates List) | Click **Candidates** tab. Enter candidate name in search field, select autocomplete, click **Search**, click **View** (eye icon). | `Candidate Name: Alex{ID}` | Candidate is returned in search results; clicking View opens application profile. |
| **10** | **Shortlist the candidate** | Candidate Workflow | On candidate profile, click **Shortlist**, enter notes in textarea, click **Save**. | `Notes: Candidate shortlisted based on resume evaluation...` | Status updates to `Status: Shortlisted`; action buttons update to show `Schedule Interview`. |
| **11** | **Schedule an interview** | Candidate Workflow | Click **Schedule Interview**, enter interview title, interviewer (autocomplete), date, and notes. Click **Save**. | `Title: Technical Round 1 - {ID}`<br>`Interviewer: Active Manager Name`<br>`Date: 2026-12-05` | Status updates to `Status: Interview Scheduled`; buttons show `Mark Interview Passed`. |
| **12** | **Update interview status** | Candidate Workflow | Click **Mark Interview Passed** action button. | N/A | Form opens for interview outcome notes. |
| **13** | **Record interview feedback** | Candidate Workflow | Enter interview feedback and evaluation comments. Click **Save**. | `Feedback: Candidate demonstrated exceptional problem solving... Passed.` | Status updates to `Status: Interview Passed`; action buttons show `Offer Job`. |
| **14** | **Mark candidate as selected** | Candidate Workflow | Click **Offer Job**, enter offer details/notes, click **Save**. | `Notes: Official employment offer letter issued to candidate.` | Status updates to `Status: Job Offered`; action buttons show `Hire`. |
| **15** | **Initiate hiring** | Candidate Workflow | Click **Hire**, enter hiring/onboarding notes, click **Save**. | `Notes: Offer accepted. Initiating onboarding and employee profile creation.` | Status updates to `Status: Hired`; recruitment lifecycle completes. |
| **16** | **Create employee record** | PIM (Add Employee) | Click **PIM** on left sidebar. Click **Add Employee** (or **+ Add**). Enter names. | `First Name: Alex{ID}`<br>`Middle Name: M`<br>`Last Name: Tester{ID}` | Basic employee details are entered. |
| **17** | **Assign employee ID** | PIM (Add Employee) | Clear default ID, enter unique custom Employee ID, click **Save**. | `Employee ID: EMP{ID}` | Employee record created; application navigates to **Personal Details** page. |
| **18** | **Update personal information** | PIM (Personal Details) | Enter Other Id, Driver License, select Gender (Male/Female), select Marital Status. Click first **Save** button. | `Other Id: OTH-{ID}`<br>`Driver License: DL-{ID}`<br>`Gender: Male`<br>`Marital Status: Single` | Personal details save successfully with `Successfully Updated` confirmation toast. |
| **19** | **Upload employee documents** | PIM (Attachments) | Scroll to Attachments, click **+ Add**, browse verification doc, enter comment, click **Save**. | `File: data/sample_employee_doc.txt`<br>`Comment: Signed Employment Contract...` | Document uploads and is listed under the Attachments table. |
| **20** | **Assign job details** | PIM (Job Details) | Click **Job** tab on sub-menu. Select Job Title from dropdown. | `Job Title: QA Lead` | Job title field updates with selected designation. |
| **21** | **Assign department and location** | PIM (Job Details) | Select Sub Unit (Department) and Location from dropdowns. | `Sub Unit: Quality Assurance`<br>`Location: Texas R&D` | Department and Location are assigned. |
| **22** | **Configure employment details** | PIM (Job Details) | Select Employment Status from dropdown, click **Save**. | `Employment Status: Full-Time Permanent` | Job information saved with `Successfully Updated` confirmation toast. |
| **23** | **Verify employee in directory** | Directory | Click **Directory** on left sidebar. Enter employee first name in search, select autocomplete, click **Search**. | `Employee Name: Alex{ID}` | Directory card appears displaying the employee full name, job title, and department. |

---

## TC_E2E_01 Test Data Record Sets

Available in [data/test_data_records.csv](file:///d:/learnings/codeceptjs/data/test_data_records.csv).

| Field | Record Set 1 (QA Lead) | Record Set 2 (Senior SDET) | Record Set 3 (Automation Architect) |
| :--- | :--- | :--- | :--- |
| **Vacancy Name** | `QA Lead Automation 101` | `Senior SDET Automation 102` | `Automation Test Architect 103` |
| **Job Title** | `QA Lead` | `Software Engineer` | `QA Architect` |
| **Candidate Name** | `Alex101 M Tester101` | `Jordan102 K Devon102` | `Morgan103 R Taylor103` |
| **Email** | `alex.tester101@example.com` | `jordan.devon102@example.com` | `morgan.taylor103@example.com` |
| **Contact Number** | `+1-555-0101` | `+1-555-0102` | `+1-555-0103` |
| **Resume File** | `data/sample_resume.txt` | `data/sample_resume.txt` | `data/sample_resume.txt` |
| **Interview Title** | `Technical Round 1 - 101` | `Technical Round 1 - 102` | `Technical Round 1 - 103` |
| **Employee ID** | `EMP101` | `EMP102` | `EMP103` |
| **Other ID** | `OTH-101` | `OTH-102` | `OTH-103` |
| **Driver License** | `DL-101` | `DL-102` | `DL-103` |
| **Marital Status** | `Single` | `Married` | `Single` |
| **Gender** | `Male` | `Female` | `Male` |
| **Document File** | `data/sample_employee_doc.txt` | `data/sample_employee_doc.txt` | `data/sample_employee_doc.txt` |
| **Sub Unit (Department)** | `Quality Assurance` | `Engineering` | `Technology Operations` |
| **Location** | `Texas R&D` | `New York HQ` | `Texas R&D` |
| **Employment Status** | `Full-Time Permanent` | `Full-Time Permanent` | `Full-Time Permanent` |

---

## Test Case 2: TC_E2E_02 - Enterprise Admin, System Security, Leave Lifecycle & Time Registry

**Objective:** Validate cross-module enterprise operations covering administrative job configuration, qualification skills setup, employee provisioning, security user credential management, leave entitlement allocation and scheduling lifecycle, through to time module customer onboarding.

### Execution Steps (21 Steps)

| Step # | Step Name | Module / Screen | Action & Navigation Details | Test Data (Inputs) | Expected Verification |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Login as administrator** | Auth / Login | Navigate to `/web/index.php/auth/login`. Enter Username and Password. Click `Login` button. | `Username: Admin`<br>`Password: admin123` | User is successfully authenticated. Dashboard page loads with user profile dropdown visible. |
| **2** | **Navigate to Admin module** | Navigation Sidebar | Click on `Admin` option in the left navigation sidebar menu. | N/A | Admin module loads displaying System Users table by default. Header breadcrumb displays `Admin`. |
| **3** | **Create a new enterprise Job Title** | Admin (Job Titles) | Navigate to `/web/index.php/admin/viewJobTitleList` (or `Job` -> `Job Titles`). Click `+ Add` button. Enter Job Title, Job Description, and Note. Click `Save`. | `Job Title: Lead Automation Arch {ID}`<br>`Description: Senior enterprise automation architect...`<br>`Note: Requires hands-on expertise with CodeceptJS...` | Form submits successfully. Application redirects to Job Titles list table. |
| **4** | **Verify Job Title in registry** | Admin (Job Titles List) | Locate the newly created Job Title in the Job Titles table registry. | `Job Title: Lead Automation Arch {ID}` | New job title appears in the table with matching title, description, and status. |
| **5** | **Create a new enterprise Skill** | Admin (Qualifications - Skills) | Navigate to `/web/index.php/admin/viewSkills` (or `Qualifications` -> `Skills`). Click `+ Add` button. Enter Skill Name and Description. Click `Save`. | `Skill Name: Playwright Framework {ID}`<br>`Description: End-to-end modern browser automation using Playwright test engines.` | Skill form submits successfully and redirects back to Skills list table. |
| **6** | **Verify Skill in registry** | Admin (Skills List) | Verify that the new skill is visible in the Skills catalog table. | `Skill Name: Playwright Framework {ID}` | The newly added skill name and description are visible in the Skills table. |
| **7** | **Navigate to PIM module** | Navigation Sidebar | Click on `PIM` option in the left navigation sidebar menu. | N/A | PIM module loads showing Employee Information list. Breadcrumb shows `PIM`. |
| **8** | **Onboard new employee** | PIM (Add Employee) | Click `+ Add` button (or navigate to `/web/index.php/pim/addEmployee`). Enter First Name, Last Name, and custom unique Employee ID. Click `Save`. | `First Name: Marcus{ID}`<br>`Last Name: Vance{ID}`<br>`Employee ID: EMP{ID}` | Employee profile is created. System redirects to Employee Personal Details page. |
| **9** | **Assign enterprise Job Details** | PIM (Job Details) | Click on `Job` tab in left sub-navigation. Select Job Title (the configured enterprise Job Title from Step 3), select Sub Unit (Department), and select Employment Status. Click `Save`. | `Job Title: Lead Automation Arch {ID}`<br>`Sub Unit: Quality Assurance`<br>`Employment Status: Full-Time Permanent` | Job details form saves successfully with `Successfully Updated` notification toast. |
| **10** | **Navigate to Admin User Management** | Admin (User Management) | Click `Admin` on left menu, then select `User Management` -> `Users`. | N/A | System Users search and management table is displayed. |
| **11** | **Provision System User credentials** | Admin (Add User) | Click `+ Add` button. Select User Role (`Admin`), search Employee Name using first name in autocomplete input, select matching employee. Set Status to `Enabled`. Enter Username, Password, and Confirm Password. Click `Save`. | `User Role: Admin`<br>`Employee Name: Marcus{ID}`<br>`Status: Enabled`<br>`Username: marcus.vance.{ID}`<br>`Password: Password@12345` | System User credentials are saved and linked to the onboarded employee. System redirects to System Users list. |
| **12** | **Search and verify System User** | Admin (System Users) | In System Users filter form, enter Username, select User Role (`Admin`). Click `Search` button. | `Username: marcus.vance.{ID}`<br>`User Role: Admin` | Search results table displays the user record with matching Username, User Role (`Admin`), Employee Name, and Status (`Enabled`). |
| **13** | **Navigate to Leave Entitlements** | Navigation / Leave | Click `Leave` on left sidebar menu, then select top menu `Entitlements` -> `Add Entitlement`. | N/A | `Add Leave Entitlement` form opens displaying Employee Name, Leave Type, and Entitlement days fields. |
| **14** | **Allocate leave entitlement days** | Leave (Add Entitlement) | In Employee Name field, type employee first name and select matching autocomplete option. Select Leave Type (e.g. `CAN - Bereavement`). Enter Entitlement days (e.g. `15.00`). Click `Save`. Confirm dialog if prompted. | `Employee Name: Marcus{ID}`<br>`Leave Type: CAN - Bereavement`<br>`Entitlement: 15.00` | Entitlement is granted to employee. Page redirects to Entitlements list or displays success confirmation. |
| **15** | **Navigate to Assign Leave** | Navigation / Leave | Click `Assign Leave` on top navigation tab (or navigate to `/web/index.php/leave/assignLeave`). | N/A | `Assign Leave` form loads with employee autocomplete, leave type, date range, and comments fields. |
| **16** | **Assign scheduled leave dates** | Leave (Assign Leave) | Type employee first name and select autocomplete option. Wait for employee leave types to load, then select Leave Type. Enter From Date (in `yyyy-dd-mm` format: `2026-15-12`) and To Date (`2026-17-12`). Enter Comments. Click `Assign`. Confirm modal if prompted. | `Employee Name: Marcus{ID}`<br>`Leave Type: CAN - Bereavement`<br>`From Date: 2026-15-12`<br>`To Date: 2026-17-12`<br>`Comments: Annual planned leave...` | Leave assignment is successfully submitted. System displays `Successfully Saved` toast notification. |
| **17** | **Navigate to Leave List** | Navigation / Leave | Click `Leave List` on top navigation tab (or navigate to `/web/index.php/leave/viewLeaveList`). | N/A | Leave List filter form and records table load. |
| **18** | **Verify scheduled leave in Leave List** | Leave (Leave List) | Remove default `Pending Approval` filter chip. Select `Scheduled` in `Show Leave with Status` dropdown and close dropdown. Type employee first name in `Employee Name` filter and select autocomplete option. Click `Search`. Verify table row. | `Employee Name: Marcus{ID}`<br>`Status Filter: Scheduled` | Table displays employee leave record with matching Date range (`2026-15-12 to 2026-17-12`), Employee Name, Leave Type, Days (`3.00`), and Status: `Scheduled (3.00)`. |
| **19** | **Navigate to Time module** | Navigation Sidebar | Click on `Time` option in the left navigation sidebar menu. | N/A | Time module loads. Header breadcrumb displays `Time`. |
| **20** | **Create new Enterprise Customer** | Time (Project Info - Customers) | Navigate to `/web/index.php/time/viewCustomers` (or `Project Info` -> `Customers`). Click `+ Add` button. Enter Customer Name and Description. Click `Save`. | `Customer Name: Global Cloud Tech {ID}`<br>`Description: Enterprise partner for CI & testing...` | Customer form submits and redirects to Customers table. |
| **21** | **Verify Customer in registry** | Time (Customers List) | Locate the newly created Customer record in the Customers list table. | `Customer Name: Global Cloud Tech {ID}` | The Customer Name and Description appear in the table rows verifying successful registration. |

---

## TC_E2E_02 Test Data Record Sets

Available in [data/admin_leave_time_records.csv](file:///d:/learnings/codeceptjs/data/admin_leave_time_records.csv).

| Field | Record Set 1 (Lead Automation Arch) | Record Set 2 (Principal Test Arch) | Record Set 3 (SDET Core Lead) |
| :--- | :--- | :--- | :--- |
| **Job Title** | `Lead Automation Arch 91001` | `Principal Test Arch 91002` | `SDET Core Lead 91003` |
| **Job Description** | Senior enterprise automation architect driving quality engineering frameworks. | Enterprise quality lead managing cross-team Playwright and CodeceptJS suites. | Technical lead driving high-throughput automated end-to-end regression pipelines. |
| **Job Specification Notes** | Requires hands-on expertise with CodeceptJS, Playwright, and TypeScript. | Experience with CI/CD matrix execution and cloud test runners. | Advanced skills in Playwright, TypeScript, and Dockerized environments. |
| **Skill Name** | `Playwright Framework 91001` | `Playwright Framework 91002` | `Playwright Framework 91003` |
| **Skill Description** | End-to-end modern browser automation using Playwright test engines. | End-to-end modern browser automation using Playwright test engines. | End-to-end modern browser automation using Playwright test engines. |
| **Employee Name** | `Marcus91001 Vance91001` | `Marcus91002 Vance91002` | `Marcus91003 Vance91003` |
| **Employee ID** | `EMP91001` | `EMP91002` | `EMP91003` |
| **Job SubUnit** | `Quality Assurance` | `Quality Assurance` | `Quality Assurance` |
| **Employment Status** | `Full-Time Permanent` | `Full-Time Permanent` | `Full-Time Permanent` |
| **User Role** | `Admin` | `Admin` | `Admin` |
| **Username** | `marcus.vance.91001` | `marcus.vance.91002` | `marcus.vance.91003` |
| **Password** | `Password@12345` | `Password@12345` | `Password@12345` |
| **Leave Entitlement Days** | `15.00` | `20.00` | `12.00` |
| **Leave From Date** | `2026-15-12` | `2026-18-12` | `2026-21-12` |
| **Leave To Date** | `2026-17-12` | `2026-20-12` | `2026-23-12` |
| **Leave Comments** | Annual planned leave for automation sprint intermission. | Year-end corporate leadership and strategy intermission. | Holiday season scheduled personal leave. |
| **Customer Name** | `Global Cloud Tech 91001` | `Global Cloud Tech 91002` | `Global Cloud Tech 91003` |
| **Customer Description** | Enterprise partner for continuous integration and automated testing systems. | Enterprise partner for continuous integration and automated testing systems. | Enterprise partner for continuous integration and automated testing systems. |

---

## Video Recordings & Execution Artifacts

- **TC_E2E_02 Execution Video:** [page@1b23b8f0cb3880faaec3576fb064984b.webm](file:///d:/learnings/codeceptjs/output/videos/page@1b23b8f0cb3880faaec3576fb064984b.webm) (Single video capturing all 21 steps)
- **Video Storage Directory:** [output/videos](file:///d:/learnings/codeceptjs/output/videos)
