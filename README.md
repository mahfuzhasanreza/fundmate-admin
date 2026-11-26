# FundMate Admin Panel

React + Vite + TailwindCSS admin dashboard for loan requests, agreements, campaigns, and donations.

## Run

```bash
npm install
npm run dev
```

## Login

Admin login uses `POST /api/admin/login` on the server, which checks the `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars (optional `ADMIN_NAME`). Visitors can also choose **Continue as guest** for a read-only tour: all pages load live data, but actions that change data are disabled.

## Routes

- `/login` Admin sign-in / guest entry
- `/admin` Overview dashboard
- `/admin/loans` Loan requests
- `/admin/loans/:id` Loan detail + offers
- `/admin/agreements` Agreements list
- `/admin/agreements/:agreementId` Agreement detail
- `/admin/campaigns` Campaign list
- `/admin/campaigns/:id` Campaign detail
- `/admin/donations` Donations list

## API integration

The UI calls the provided endpoints directly. Default base URL is `https://fundmate-server-six.vercel.app` (override with `VITE_API_BASE`).

### Requests used

- `GET /api/loan-requests?status=pending`
- `GET /api/loan-requests?status={status}&userEmail={email}`
- `GET /api/loan-requests/:id`
- `GET /api/loan-requests/:id/offers`
- `GET /api/loan-requests/:id/borrower-stats`
- `POST /api/loan-requests/:loanId/offers/:offerId/accept`
- `GET /api/loan-agreements` (list fallback only)
- `GET /api/loan-agreements/:agreementId`
- `POST /api/loan-agreements/:agreementId/payments/:paymentId/mark-paid`
- `POST /api/loan-agreements/:agreementId/payments/:paymentId/receipt`
- `POST /api/loan-agreements/:agreementId/payments/:paymentId/reject`
- `GET /api/campaigns`
- `GET /api/campaigns/:id`
- `GET /api/campaigns/:id/donations`
- `POST /api/campaigns/:id/donations`
- `DELETE /api/campaigns/:id/donations/:donationId`
- `GET /api/donations` (donations list fallback only)

### Notes

- Loading states are displayed while data is retrieved.
- API failures show error toasts in the UI.
- All data handling lives in `src/data/api.js`.
