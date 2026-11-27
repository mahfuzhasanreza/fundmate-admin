# FundMate Admin Panel

The administration dashboard for **FundMate**, a peer-to-peer lending and crowdfunding platform. Administrators use it to watch loan requests, offers, loan agreements, repayments, campaigns and donations, and to step in when needed. A read-only **guest mode** lets visitors look around with live data without being able to change anything.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-6-CA4245?logo=reactrouter&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

**Live dashboard:** https://fundmate-console.vercel.app

---

## Table of Contents

- [Part of the FundMate Platform](#part-of-the-fundmate-platform)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Authentication & Access Control](#authentication--access-control)
- [Routes](#routes)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Integration](#api-integration)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Author](#author)

---

## Part of the FundMate Platform

| Repository | Description |
| --- | --- |
| [fundmate-client](https://github.com/mahfuzhasanreza/fundmate-client) | Public web app for borrowers, lenders, campaign creators and donors |
| **fundmate-admin** (this repo) | Admin dashboard for monitoring and moderating platform activity |
| [fundmate-server](https://github.com/mahfuzhasanreza/fundmate-server) | REST + Socket.IO backend shared by both front ends |

---

## Features

- **Overview dashboard** – headline counts for loan requests, campaigns and other platform activity.
- **Loan management** – filter loan requests by status or borrower, view details and offers, and accept an offer for a borrower.
- **Agreement oversight** – review each agreement's repayment schedule and mark instalments as paid, attach receipts or reject payments.
- **Campaign management** – browse campaigns, view their donations, add donations and remove invalid ones.
- **Donations ledger** – one list of donations across every campaign.
- **Admin sign-in** – checked against server-side credentials.
- **Guest mode** – a read-only tour with live data; every write action is disabled in the UI and blocked in the API layer.
- **Clear feedback** – loading indicators, empty states and error toasts on every page.

---

## Tech Stack

| Concern | Technology |
| --- | --- |
| UI library | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (PostCSS + Autoprefixer) |
| Routing | React Router 6 |
| State | React Context (auth) + local component state |
| HTTP | Native `fetch` wrapped in `src/data/api.js` |
| Hosting | Vercel |

---

## Architecture

```mermaid
flowchart LR
    AD(("Admin / Guest"))

    subgraph Admin["fundmate-admin (React SPA)"]
        LG["Login page"]
        AC["AuthContext<br/>+ RequireAuth"]
        SS["session.js<br/>(localStorage)"]
        LY["Layout<br/>Sidebar · Topbar"]
        PG["Pages<br/>Dashboard · Loans · Agreements<br/>Campaigns · Donations"]
        API["data/api.js<br/>fetch + normalise<br/>+ guest write guard"]
    end

    SRV["fundmate-server<br/>REST API"]
    DB[("MongoDB")]

    AD --> LG
    LG --> AC
    AC <--> SS
    AC --> LY --> PG
    PG --> API
    LG --> API
    API -- HTTP/JSON --> SRV
    SRV --> DB
```

Every network call goes through `src/data/api.js`. It unwraps the server's `{ success, data }` envelope, maps the raw MongoDB documents into consistent UI models, and refuses write requests while a guest session is active.

---

## Authentication & Access Control

```mermaid
sequenceDiagram
    actor U as User
    participant L as Login page
    participant A as AuthContext
    participant S as localStorage
    participant API as fundmate-server

    alt Sign in as admin
        U->>L: Email + password
        L->>API: POST /api/admin/login
        API-->>L: { email, name, role: "admin" }
        L->>A: login(session)
        A->>S: save session (role: admin)
    else Continue as guest
        U->>L: Click "Continue as guest"
        L->>A: login({ role: "guest" })
        A->>S: save session (role: guest)
    end

    U->>A: Open /admin/*
    A->>A: RequireAuth checks the session
    A-->>U: Render the page, or redirect to /login
```

| Capability | Admin | Guest |
| --- | :---: | :---: |
| View dashboard, loans, agreements, campaigns, donations | ✅ | ✅ |
| Accept a loan offer | ✅ | ❌ |
| Mark paid / attach receipt / reject a payment | ✅ | ❌ |
| Add or delete a donation | ✅ | ❌ |

Admin credentials are never stored in this repository. The server compares them with its `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables.

> **Note:** the session is kept in `localStorage` and is used to control the UI. The server endpoints themselves are not yet protected by tokens, so this panel should not be treated as a security boundary.

---

## Routes

| Path | Page | Description |
| --- | --- | --- |
| `/login` | `Login` | Admin sign-in or guest entry |
| `/admin` | `Dashboard` | Platform overview |
| `/admin/loans` | `Loans` | Loan requests with filters |
| `/admin/loans/:id` | `LoanDetail` | Loan details and offers |
| `/admin/agreements` | `Agreements` | All loan agreements |
| `/admin/agreements/:agreementId` | `AgreementDetail` | Repayment schedule and payment actions |
| `/admin/campaigns` | `Campaigns` | All campaigns |
| `/admin/campaigns/:id` | `CampaignDetail` | Campaign details and donations |
| `/admin/donations` | `Donations` | Donations across all campaigns |

Every `/admin/*` route is wrapped in `RequireAuth`. Unknown paths redirect to `/admin`.

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- A running [fundmate-server](https://github.com/mahfuzhasanreza/fundmate-server) (the deployed API is used by default)

### Installation

```bash
git clone https://github.com/mahfuzhasanreza/fundmate-admin.git
cd fundmate-admin
npm install
cp .env.example .env
npm run dev
```

Vite prints the local URL, usually **http://localhost:5173**.

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_BASE` | `https://fundmate-server-six.vercel.app` | Base URL of the FundMate API (no trailing slash) |

```env
VITE_API_BASE=https://fundmate-server-six.vercel.app
```

> Vite bundles `VITE_*` variables into the browser build, so never put secrets here. Admin credentials belong on the **server**.

---

## API Integration

| Method | Endpoint | Used for |
| --- | --- | --- |
| `POST` | `/api/admin/login` | Admin sign-in |
| `GET` | `/api/loan-requests?status=&userEmail=` | Loan list and dashboard counts |
| `GET` | `/api/loan-requests/:id` | Loan detail and borrower info |
| `GET` | `/api/loan-requests/:id/offers` | Offers on a loan |
| `POST` | `/api/loan-requests/:loanId/offers/:offerId/accept` | Accept an offer |
| `GET` | `/api/loan-agreements` | Agreement list |
| `GET` | `/api/loan-agreements/:agreementId` | Agreement detail |
| `POST` | `/api/loan-agreements/:agreementId/payments/:paymentId/mark-paid` | Mark an instalment paid |
| `POST` | `/api/loan-agreements/:agreementId/payments/:paymentId/receipt` | Attach a receipt |
| `POST` | `/api/loan-agreements/:agreementId/payments/:paymentId/reject` | Reject a payment |
| `GET` | `/api/campaigns` | Campaign list |
| `GET` | `/api/campaigns/:id` | Campaign detail |
| `GET` | `/api/campaigns/:id/donations` | Donations for a campaign |
| `POST` | `/api/campaigns/:id/donations` | Add a donation |
| `DELETE` | `/api/campaigns/:id/donations/:donationId` | Delete a donation |
| `GET` | `/api/donations` | Donations ledger |

See the [server README](https://github.com/mahfuzhasanreza/fundmate-server#api-reference) for request and response details.

---

## Project Structure

```
fundmate-admin/
├── src/
│   ├── auth/
│   │   ├── AuthContext.jsx    # Session state and login/logout
│   │   ├── RequireAuth.jsx    # Route guard
│   │   └── session.js         # localStorage persistence
│   ├── components/            # Card, Table, Filters, StatusBadge, Loader,
│   │                          # EmptyState, Toast, Layout, Sidebar, Topbar
│   ├── data/
│   │   └── api.js             # All API calls, normalisation, guest guard
│   ├── pages/                 # One component per route
│   ├── App.jsx                # Route table
│   ├── main.jsx
│   └── index.css
├── .env.example
├── vercel.json                # SPA rewrites
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Deployment

The project is ready for **Vercel**. `vercel.json` rewrites every path to `index.html` so client-side routes work on refresh.

```bash
npm i -g vercel
vercel --prod
```

Set `VITE_API_BASE` in the Vercel project's environment variables if you are not using the default API.

---

## Author

**Mahfuz Hasan Reza** – [@mahfuzhasanreza](https://github.com/mahfuzhasanreza)
