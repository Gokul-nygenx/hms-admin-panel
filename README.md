# Hospital Management System – Admin Panel (`hms-admin-panel`)

> **Executive Governance, RBAC, Finance, HR, and Integrations Console** built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Supabase Auth**.

---

## 1. Project Overview & Architecture

`hms-admin-panel` is the dedicated administrative control plane for hospital leadership, system administrators, chief financial officers, HR directors, and compliance managers. It centralizes cross-departmental governance, staff permissions, revenue reconciliation, payroll processing, recruitment pipelines, hospital-wide communication broadcasts, promotional campaigns, and third-party integrations.

### Current Implementation State
- **Framework**: Next.js 16.4 (App Router) + React 19 + TypeScript 5.9 + Tailwind CSS 4.3.
- **Routing Shell**: Route group `(admin)` with layout `src/app/(admin)/layout.tsx` hosting `AdminSidebarShell.tsx`.
- **Navigation Shell**: Left sidebar with dark aesthetic (`bg-slate-900`) and emerald highlights for executive control.
- **Placeholder Route Pages**:
  - `dashboard`, `rbac-config`, `finance-payroll`, `hr-careers`, `manpower`, `notices-ads`, and `reports-integrations`.
- **Infrastructure Clients**:
  - `src/lib/api.ts`: Centralized fetch client communicating with `hms-backend-api`.
  - `src/lib/supabase.ts`: Supabase browser client for admin authentication and token management.
  - `.env.example`: Configured for `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

---

## 2. Functional Requirements & Administrative Consoles

Based on the **Integrated Hospital Management System Functional Requirements Specification**, the admin panel encompasses:

### 2.1 Executive Dashboard & Hospital-Wide Analytics (§5.1, §8.2)
- **High-Level KPIs**:
  - Total active inpatients, OPD footfall, and emergency registrations.
  - Overall Bed Occupancy Rate (%) across General, AC, VIP, ICU, and Emergency wards.
  - Average Length of Stay (ALOS) broken down by clinical specialty.
  - Real-time revenue collections (Cash, UPI, Razorpay Gateway, Insurance TPAs) vs. daily target.
  - Pharmacy inventory valuation and batches expiring in <30, <60, and <90 days.
  - Laboratory turnaround time (TAT) compliance (Order to Result release).
  - Cross-branch comparative metrics for multi-facility operations.

### 2.2 Role-Based Access Control (RBAC) & User Management (§8.1)
- **User Directory**: Search, invite, activate, deactivate, or suspend staff accounts across all hospital branches.
- **Role Assignment**: Assign one or more standardized roles:
  - `Doctor`, `Nurse`, `Receptionist`, `Pharmacist`, `Lab Technician`, `Blood Bank Officer`, `Case Manager`, `Accountant`, `HR Manager`, `Super Admin`.
- **Granular Permissions Matrix**:
  - Module-level toggles: *Read*, *Write*, *Approve*, *Export*, *Delete*.
  - Strict data segregation: Clinical staff cannot view financial ledgers; billing staff cannot view confidential clinical diagnosis notes; HR cannot alter laboratory reports.
- **Audit Logging**: Immutable tracking of every role/permission change, showing *who changed what*, *previous vs. new value*, and *timestamp*.

### 2.3 Finance, Billing & Staff Payroll Management (§5.7, §8.2)
- **Revenue & Collections Ledger**:
  - Unified view of OPD counter fees, IPD admission charges, pharmacy dispensing receipts, and diagnostic bills.
  - **Payment Reconciliation**: Automated reconciliation matching Razorpay settlement batches against local invoices, flagging discrepancies.
  - Advance deposits, refund authorization, and bad debt write-offs with multi-step approval.
- **Staff Payroll Engine**:
  - Monthly payroll generation for doctors, nurses, technicians, and administrative personnel.
  - Salary structures: Base pay, allowances (HRA, Medical), deductions (PF, ESI, TDS), and attendance adjustments.
  - Bulk payslip generation and confidential payslip download.

### 2.4 HR, Recruitment & Careers Portal (§6.1)
- **Job Vacancy Authoring**:
  - Create and manage job openings across departments (e.g. "Senior Cardiologist", "ICU Nurse", "Lab Tech").
  - Configurable attributes: Department, employment type (Full-time, Part-time, Locum), experience required, opening date, closing date.
  - Status lifecycle: *Draft* → *Published (Visible on Patient App / Public Site)* → *Paused* → *Closed*.
- **Candidate Pipeline Tracker**:
  - Kanban / Table pipeline: *Submitted* → *Under Review* → *Shortlisted* → *Interview Scheduled* → *Selected* → *Not Selected*.
  - In-app CV/Resume viewer and qualification certificate inspector.
  - Interview scheduling: assign interview panel members, send candidate invites via email/SMS, and record structured interviewer ratings.
  - Offer letter generation and onboarding checklists.

### 2.5 Manpower & Shift Rostering Management (§7.5)
- **Department Roster Planner**:
  - Monthly/weekly shift planning (Morning, Evening, Night) for clinical and nursing staff.
  - Nurse-to-patient ratio monitoring to ensure hospital accreditation compliance.
  - Leave management and shift swap requests.
- **External Staffing Agency Contracts**:
  - Manage approved third-party staffing agencies supplying security guards, contract nurses, and housekeeping personnel.
  - Mandatory clinical credential and registration certificate verification before permitting temporary nurses on duty.
  - Agency timesheet verification and invoice matching.

### 2.6 Notices, Announcements & Promotions Management (§6.2, §6.3)
- **Announcements & Hospital Notices**:
  - Target audience selector: *All Hospital Staff*, *Specific Department*, *Specific Roles*, or *All Patients*.
  - Categories: *General*, *Urgent / Broadcast*, *Clinical Safety Alert*, *HR Notice*, *Facility Maintenance*, *Public Health Advisory*.
  - Priority flags (Normal, High, Critical Emergency Broadcast).
  - Mandatory Acknowledgement tracking: tracks which staff members have read and signed off on critical clinical safety bulletins.
- **Advertisements & Health Offers**:
  - Campaign authoring for patient mobile app banners: Title, promotional banner image, destination URL, campaign dates.
  - Health checkup packages: Set special discounted rates, eligibility conditions, and promo codes.
  - **Clinical Claims Review Gate**: Mandatory clinical review before publishing medical claims or checkup packages to prevent misleading health advertising.
  - Privacy-preserving engagement analytics: impressions, clicks, enquiries, and package bookings.

### 2.7 Reports & Integrations Console (§8.2, §8.4)
- **Reports Export Center**:
  - On-demand and scheduled reports for Operations, Clinical Performance, Finance, Pharmacy Expiry, and Recruitment.
  - Export formats: Executive PDF summaries (WeasyPrint), comprehensive data workbooks in Excel (`.xlsx`), and machine-readable CSV files.
- **Third-Party Integrations Status Monitor**:
  - Health status and API key management for:
    - *Payment Gateway*: Razorpay (Webhook secret, Key ID).
    - *Push Notifications*: Firebase Cloud Messaging (FCM).
    - *SMS & WhatsApp Gateways*: MSG91 and Gupshup.
    - *Transactional Email*: Resend.
    - *Health Interoperability*: ABDM (Ayushman Bharat Digital Mission) & HL7/FHIR endpoints.
    - *Insurance TPAs*: Cashless claims portal connectors.

---

## 3. What to Build Next (Implementation Roadmap)

```mermaid
flowchart TD
    M1[Phase 1: Super Admin Auth & Dynamic RBAC] --> M2[Phase 2: Executive Dashboard & Finance]
    M2 --> M3[Phase 3: HR Careers & Manpower Rostering]
    M3 --> M4[Phase 4: Notices Broadcaster & Ads Manager]
    M4 --> M5[Phase 5: Reports Engine & Integrations Console]
```

### Phase 1: Super Admin Auth & Granular RBAC Permission Engine
- [ ] Implement Supabase Auth guard ensuring only users with `hms_role: "admin"` or `"super_admin"` can access `(admin)` routes.
- [ ] Build User Directory in `src/app/(admin)/rbac-config/page.tsx` with search, branch filter, and role editor.
- [ ] Implement interactive Permission Matrix table allowing admins to toggle read/write permissions per role.
- [ ] Connect with `GET /api/v1/auth/roles` and `PUT /api/v1/auth/permissions`.

### Phase 2: Executive Dashboard & Finance Reconciliation
- [ ] Build KPI Cards & Charts in `src/app/(admin)/dashboard/page.tsx` using Recharts / Chart.js for revenue trends, bed occupancy, and OPD footfall.
- [ ] Implement Payment Reconciliation Table in `src/app/(admin)/finance-payroll/page.tsx` comparing Razorpay gateway settlements against hospital cashier ledger.
- [ ] Build Monthly Staff Payroll processing wizard with base pay, allowances, deductions, and payslip export triggers.

### Phase 3: HR Recruitment Pipeline & Rostering Matrix
- [ ] Build Job Vacancy Authoring in `src/app/(admin)/hr-careers/page.tsx` with rich description editor and publish/pause toggle.
- [ ] Build Candidate Application Kanban board with stages: *Submitted*, *Review*, *Interview*, *Offer*.
- [ ] Implement Shift Rostering Grid in `src/app/(admin)/manpower/page.tsx` with nurse-to-patient ratio alerts.

### Phase 4: Notices Broadcaster & Health Package Ads Manager
- [ ] Build Notice Creator in `src/app/(admin)/notices-ads/page.tsx` with audience selector (Staff vs. Patients) and Urgent Broadcast push trigger.
- [ ] Build Acknowledgement Compliance table showing which staff have acknowledged mandatory safety circulars.
- [ ] Build Health Package & Promo Code creator with clinical approval sign-off gate.

### Phase 5: Export Engine & Integrations Console
- [ ] Build Report Exporter in `src/app/(admin)/reports-integrations/page.tsx` calling backend PDF/Excel generation endpoints.
- [ ] Build Integrations Status Panel showing live connection ping for Razorpay, FCM, MSG91, and Resend.

---

## 4. API Endpoints Consumed (Backend Dependencies)

| Module | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **RBAC** | `GET` | `/api/v1/auth/users` | List staff users with roles and branch filters |
| **RBAC** | `PUT` | `/api/v1/auth/users/{id}/role` | Update user role and departmental permissions |
| **Dashboard** | `GET` | `/api/v1/reports/executive-kpis` | Aggregated hospital metrics & occupancy |
| **Finance** | `GET` | `/api/v1/billing/reconciliation` | Reconcile Razorpay vs. internal invoice ledger |
| **Payroll** | `POST` | `/api/v1/payroll/generate-monthly` | Calculate and finalize monthly payroll |
| **Careers** | `POST` | `/api/v1/hr-careers/vacancies` | Create and publish job openings |
| **Careers** | `GET` | `/api/v1/hr-careers/applications` | Candidate applications & uploaded resumes |
| **Manpower** | `POST` | `/api/v1/external-coord/agency-requests` | Request temporary staff from agencies |
| **Notices** | `POST` | `/api/v1/notices-ads/notices` | Publish broadcast notice & send push alerts |
| **Notices** | `GET` | `/api/v1/notices-ads/acknowledgements` | View notice read/acknowledgement statistics |
| **Ads** | `POST` | `/api/v1/notices-ads/campaigns` | Create promotional campaign / health camp offer |
| **Reports** | `POST` | `/api/v1/reports/export-excel` | Stream multi-sheet XLSX report |
| **Reports** | `POST` | `/api/v1/reports/export-pdf` | Generate WeasyPrint executive summary PDF |

---

## 5. Development & Verification Commands

```bash
# Install dependencies
pnpm install

# Run TypeScript typecheck
pnpm exec tsc --noEmit

# Run ESLint linter
pnpm run lint

# Build production bundle
pnpm run build

# Start Next.js development server
pnpm run dev
```
