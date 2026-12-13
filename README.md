
# Aasra (آسرا) — Charity-Based Blood Donation Platform

> **"A Little Help Can Save a Life."**

A clean, privacy-first, voluntary blood donation web application built with **React** and **Vite** for **COMSATS University Islamabad (Abbottabad Campus)** — *Web Technologies (Assignment 3)*.

---

## Course & Submission Details

| Field | Details |
|---|---|
| **University** | COMSATS University Islamabad, Abbottabad Campus |
| **Department** | Department of Computer Science |
| **Course** | Web Technologies |
| **Assignment** | Assignment-3 [CLO-3, C2: Applying] |
| **Class** | BSE-5B |
| **Instructor** | Bushra Mushtaq |
| **Date** | 15th December 2026 |
| **Repository** | [github.com/Sheryar-Ahmad/Aasra](https://github.com/Sheryar-Ahmad/Aasra) |

---

## About Aasra

Finding a compatible, available blood donor during an emergency often relies on scattered social media posts and informal contacts. **Aasra** provides a calm, structured, and trustworthy web platform where voluntary blood donors and recipients can connect directly without any financial transactions.

### Core Principles
- **100% Free & Voluntary:** Buying, selling, or requesting payment for blood is strictly prohibited.
- **Privacy by Design:** Donor phone numbers and emails are never shown publicly; contact details are revealed only after a donor explicitly accepts a request.
- **Two-Party Fulfilment:** Accepting a request means willingness to coordinate. A donation is marked as *Fulfilled* only when both the donor and the recipient confirm it took place.
- **Medical Safety:** Aasra is a coordination platform, not a medical provider. All clinical screening and compatibility checks belong to qualified healthcare professionals.

---

## Key Features

### 1. Authentication & Onboarding
- Role-based registration (**Donor** or **Recipient**) with required field validation and password rules
- Login with email or phone number and 2-step password recovery flow
- Protected routes with automatic role-based redirection

### 2. Donor Portal
- **Donor Dashboard:** Blood group summary, live availability toggle, incoming request preview, and donation history snapshot
- **Profile Setup:** Select blood group (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`), city, area, and optional last donation date
- **Incoming Requests:** Review request details, accept or decline with clear coordination notice, and confirm donation completion
- **Donation History:** Track confirmed donations

### 3. Recipient Portal
- **Find Donors:** Filter available donors by blood group, city, and area with non-medical search notice
- **Donor Profile View:** Inspect masked donor profile (`First Name + Last Initial`) with privacy protection and Report/Block options
- **Create Blood Request:** Two-step form and review confirmation before submission (units, hospital, urgency, required date, details)
- **Request Tracking:** Filter requests by status (`Pending`, `Accepted`, `In Progress`, `Fulfilled`, `Cancelled`), view status timeline, see revealed donor contact after acceptance, and confirm fulfilment

### 4. Administration Console
- **Dashboard:** Platform metrics (Registered Users, Active Donors, Open Requests, Open Reports), weekly request activity chart, and recent reports
- **Reports Moderation:** Filter reports by status and take action (`Suspend`, `Warn`, `Dismiss`) with mandatory reason logging
- **User & Request Management:** Search users by name/role/status, suspend or reactivate accounts, and monitor platform requests
- **Notifications & Help:** In-app notification center with unread tracking and FAQ/Safety guidelines page

---

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite 5
- **Routing:** React Router DOM v6
- **Icons:** Lucide React
- **Styling:** Custom CSS Design Tokens (`tokens.css`, `global.css`) following the *Minimal Humanitarian* palette (`Deep Crimson #A52D3A`, `Warm Ivory #F7F5F0`, `Forest Green #243A35`, `Soft Stone #D9D5CC`)

---

## Project Structure

```text
Aasra/
├── frontend/                              # Vite React Web Application
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── app/                           # App shell and protected routes
│       ├── components/
│       │   ├── common/                    # Button, StatusChip, BloodGroupBadge, Dialog, EmptyState, Skeleton
│       │   ├── forms/                     # InputField, SelectField
│       │   └── navigation/                # TopNavBar, AdminSidebar
│       ├── features/
│       │   ├── auth/                      # Landing/Login, Register, ForgotPassword
│       │   ├── donor/                     # DonorDashboard, ProfileSetup, Requests, History
│       │   ├── recipient/                 # FindDonors, DonorProfileModal, CreateRequest, MyRequests, RequestDetail, Profile
│       │   ├── admin/                     # AdminDashboard, AdminReports, AdminUsers, AdminRequests, AdminSettings
│       │   ├── notifications/             # NotificationsPage
│       │   └── help/                      # HelpPage (FAQ & Safety Disclaimers)
│       ├── services/                      # REST API client & AuthContext
│       └── styles/                        # Design tokens & global stylesheet
├── screenshots/                           # Application output screenshots
├── Aasra_Project_Proposal.docx            # Project Proposal document
├── Assignment_3_Web_Technologies_Aasra.docx # Assignment-3 MS Word report
└── README.md
```

---

## Group Members & Component Ownership

| Student Name | Registration No. | Assigned Modules & Components |
|---|---|---|
| **Sheheryar Ahmad** | `FA24-BSE-002` | **Core Architecture, Auth & Donor Portal:** `App.jsx`, `routes.jsx`, `authContext.jsx`, `api.js`, `tokens.css`, `global.css`, `Button.jsx`, `InputField.jsx`, `SelectField.jsx`, `TopNavBar.jsx`, `LandingAndLoginPage.jsx`, `RegisterPage.jsx`, `ForgotPasswordPage.jsx`, `DonorDashboard.jsx`, `DonorProfileSetup.jsx`, `DonorRequestsPage.jsx`, `DonorHistoryPage.jsx` |
| **Muhammad Owais** | `FA24-BSE-054` | **Recipient Portal & Request Workflow:** `BloodGroupBadge.jsx`, `StatusChip.jsx`, `EmptyState.jsx`, `LoadingSkeleton.jsx`, `ConfirmationDialog.jsx`, `FindDonorsPage.jsx`, `DonorProfileModal.jsx`, `CreateBloodRequestModal.jsx`, `MyBloodRequestsPage.jsx`, `RequestDetailModal.jsx`, `ProfilePage.jsx` |
| **Muhammad Hammad** | `FA24-BSE-060` | **Admin Console, Moderation & Support:** `AdminSidebar.jsx`, `AdminDashboardPage.jsx`, `AdminReportsPage.jsx`, `AdminUsersPage.jsx`, `AdminRequestsPage.jsx`, `AdminSettingsPage.jsx`, `NotificationsPage.jsx`, `HelpPage.jsx` |

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/Sheryar-Ahmad/Aasra.git
cd Aasra/frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The frontend runs at `http://localhost:5173` (configured in `vite.config.js` to proxy `/api` requests to `http://localhost:5000`).

### Production Build

```bash
npm run build
```

---

## Screenshots

| Landing & Login | Find Donors (Recipient) |
|---|---|
| ![Landing and Login](screenshots/01_landing_login.png) | ![Find Donors](screenshots/02_find_donors.png) |

| Donor Dashboard | Admin Dashboard |
|---|---|
| ![Donor Dashboard](screenshots/03_donor_dashboard.png) | ![Admin Dashboard](screenshots/04_admin_dashboard.png) |

---

## Disclaimer

> *Aasra is not a medical provider. Medical decisions belong to healthcare professionals. Donations through Aasra are voluntary and free.*
