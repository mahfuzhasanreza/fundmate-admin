import { isGuestSession } from "../auth/session.js";

const API_BASE = (
  import.meta.env.VITE_API_BASE || "https://fundmate-server-six.vercel.app"
).replace(/\/+$/, "");

const unwrapData = (payload) => {
  if (payload && typeof payload === "object" && "success" in payload) {
    return payload.data;
  }
  return payload;
};

const titleCase = (value) => {
  if (!value) return value;
  const text = String(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const normalizeLoan = (loan) => ({
  id: loan._id || loan.id,
  title: loan.loanTitle || loan.title,
  amount: loan.loanAmount || loan.amount || 0,
  status: titleCase(loan.status || "pending"),
  borrowerName: loan.borrowerName || loan.borrower?.name || "Unknown borrower",
  borrowerAvatar: loan.borrowerAvatar || loan.borrower?.avatar || "",
  borrowerLocation: loan.borrowerLocation || loan.borrower?.location || "—",
  borrowerEmail: loan.userEmail || loan.borrower?.email || "",
  createdAt: loan.createdAt || loan.createdAtFormatted || "",
  borrowerStats: loan.borrower
    ? {
        totalBorrowed: loan.borrower.totalBorrowed || 0,
        successfulLoans: loan.borrower.successfulLoans || 0,
        memberSince: loan.borrower.memberSince || "—"
      }
    : null
});

const normalizeOffer = (offer) => ({
  id: offer._id || offer.id,
  lender: offer.lenderName || offer.lenderEmail || offer.lender || "Lender",
  amount: offer.amount || offer.offeredAmount || 0,
  rate: offer.rate || offer.apr || null,
  term: offer.term || offer.tenure || null,
  status: titleCase(offer.status || "pending")
});

const normalizeAgreement = (agreement) => ({
  id: agreement._id || agreement.id,
  status: titleCase(agreement.status || "active"),
  borrower: agreement.borrower?.email || agreement.borrower || "—",
  lender: agreement.lender?.email || agreement.lender || "—",
  createdAt: agreement.createdAt || ""
});

const normalizeAgreementDetail = (agreement) => ({
  id: agreement._id || agreement.id,
  loanTitle: agreement.loan?.title || agreement.loanTitle || "Loan agreement",
  borrower: agreement.borrower?.email || agreement.borrower || "—",
  lender: agreement.lender?.email || agreement.lender || "—",
  amount: agreement.loan?.acceptedAmount || agreement.amount || 0,
  repaymentPlan: (agreement.repaymentPlan || []).map((item) => ({
    id: item.id || item._id || String(item.paymentId || ""),
    dueDate: item.dueDate || item.date || "—",
    amount: item.amount || 0,
    status: titleCase(item.status || "pending")
  })),
  documents: agreement.documents || [],
  messages: agreement.messages || []
});

const normalizeCampaign = (campaign) => ({
  id: campaign._id || campaign.id,
  title: campaign.title || campaign.campaignTitle || "Campaign",
  target: campaign.targetAmount || campaign.target || 0,
  raised: campaign.raisedAmount || campaign.raised || 0,
  status: titleCase(campaign.status || "active"),
  campaignImage:
    campaign.campaignImage || campaign.campaignImages?.[0] || campaign.images?.[0] || ""
});

const normalizeCampaignDetail = (campaign) => ({
  id: campaign._id || campaign.id,
  title: campaign.title || campaign.campaignTitle || "Campaign",
  description:
    campaign.description || campaign.campaignStory || campaign.shortDescription || "",
  target: campaign.targetAmount || campaign.target || 0,
  raised: campaign.raisedAmount || campaign.raised || 0,
  status: titleCase(campaign.status || "active")
});

const normalizeDonation = (donation) => ({
  id: donation._id || donation.id,
  donor: donation.donorName || donation.donor || donation.donorEmail || "Anonymous",
  amount: donation.amount || 0,
  date: donation.createdAt || donation.date || "—"
});

async function fetchJson(url, options) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const body = isJson ? await response.json() : null;
  if (!response.ok) {
    throw new Error(body?.message || `Request failed: ${response.status}`);
  }
  if (!isJson) {
    throw new Error(`Unexpected non-JSON response from ${url}`);
  }
  return body;
}

export const GUEST_READ_ONLY_MESSAGE =
  "Guest mode is read-only. Sign in as admin to make changes.";

function assertCanWrite() {
  if (isGuestSession()) {
    throw new Error(GUEST_READ_ONLY_MESSAGE);
  }
}

export async function adminLogin(email, password) {
  const data = await fetchJson(`${API_BASE}/api/admin/login`, {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  return unwrapData(data);
}

export async function getDashboardOverview() {
  const [loanRequests, campaigns] = await Promise.all([
    fetchJson(`${API_BASE}/api/loan-requests?status=pending`),
    fetchJson(`${API_BASE}/api/campaigns`)
  ]);
  const loanList = unwrapData(loanRequests) || [];
  const campaignList = unwrapData(campaigns) || [];
  return {
    kpis: {
      totalLoanRequests: loanList.length,
      activeLoans: null,
      totalCampaigns: campaignList.length,
      totalDonations: null,
      totalOffers: null,
      totalAgreements: null
    },
    recentActivity: []
  };
}

export async function getLoanRequests({ status, userEmail } = {}) {
  const query = new URLSearchParams();
  if (status) query.append("status", status.toLowerCase());
  if (userEmail) query.append("userEmail", userEmail);
  const data = await fetchJson(`${API_BASE}/api/loan-requests?${query.toString()}`);
  return (unwrapData(data) || []).map(normalizeLoan);
}

export async function getLoanRequestById(id) {
  const data = await fetchJson(`${API_BASE}/api/loan-requests/${id}`);
  const loan = unwrapData(data) || {};
  return normalizeLoan(loan);
}

export async function getLoanOffers(id) {
  const data = await fetchJson(`${API_BASE}/api/loan-requests/${id}/offers`);
  return (unwrapData(data) || []).map(normalizeOffer);
}

export async function acceptLoanOffer(loanId, offerId) {
  assertCanWrite();
  return fetchJson(`${API_BASE}/api/loan-requests/${loanId}/offers/${offerId}/accept`, {
    method: "POST"
  });
}

export async function getLoanAgreements() {
  const data = await fetchJson(`${API_BASE}/api/loan-agreements`);
  return (unwrapData(data) || []).map(normalizeAgreement);
}

export async function getAgreementDetail(id) {
  const data = await fetchJson(`${API_BASE}/api/loan-agreements/${id}`);
  return normalizeAgreementDetail(unwrapData(data) || {});
}

export async function markPaymentPaid(agreementId, paymentId) {
  assertCanWrite();
  return fetchJson(
    `${API_BASE}/api/loan-agreements/${agreementId}/payments/${paymentId}/mark-paid`,
    {
      method: "POST"
    }
  );
}

export async function uploadPaymentReceipt(agreementId, paymentId) {
  assertCanWrite();
  return fetchJson(`${API_BASE}/api/loan-agreements/${agreementId}/payments/${paymentId}/receipt`, {
    method: "POST"
  });
}

export async function rejectPayment(agreementId, paymentId) {
  assertCanWrite();
  return fetchJson(`${API_BASE}/api/loan-agreements/${agreementId}/payments/${paymentId}/reject`, {
    method: "POST"
  });
}

export async function getCampaigns() {
  const data = await fetchJson(`${API_BASE}/api/campaigns`);
  return (unwrapData(data) || []).map(normalizeCampaign);
}

export async function getCampaignDetail(id) {
  const data = await fetchJson(`${API_BASE}/api/campaigns/${id}`);
  return normalizeCampaignDetail(unwrapData(data) || {});
}

export async function getCampaignDonations(id) {
  const data = await fetchJson(`${API_BASE}/api/campaigns/${id}/donations`);
  return (unwrapData(data) || []).map(normalizeDonation);
}

export async function createCampaignDonation(id, payload) {
  assertCanWrite();
  const data = await fetchJson(`${API_BASE}/api/campaigns/${id}/donations`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
  return normalizeDonation(unwrapData(data) || {});
}

export async function deleteCampaignDonation(id, donationId) {
  assertCanWrite();
  return fetchJson(`${API_BASE}/api/campaigns/${id}/donations/${donationId}`, {
    method: "DELETE"
  });
}

export async function getAllDonations() {
  const data = await fetchJson(`${API_BASE}/api/donations`);
  return (unwrapData(data) || []).map(normalizeDonation);
}

export async function getBorrowerStats(id) {
  const data = await fetchJson(`${API_BASE}/api/loan-requests/${id}`);
  const loan = unwrapData(data) || {};
  return loan.borrower || null;
}
