export const mockDashboard = {
  kpis: {
    totalLoanRequests: 128,
    activeLoans: 64,
    totalCampaigns: 42,
    totalDonations: "$186,420",
    totalOffers: 312,
    totalAgreements: 58
  },
  recentActivity: [
    {
      id: "L-1024",
      type: "Loan Request",
      title: "Equipment expansion for cafe",
      amount: "$7,800",
      status: "Pending",
      actor: "Nora Bell",
      date: "Jan 23, 2026"
    },
    {
      id: "C-204",
      type: "Campaign",
      title: "Green roof community drive",
      amount: "$12,400",
      status: "Active",
      actor: "Ishaan Patel",
      date: "Jan 22, 2026"
    },
    {
      id: "D-589",
      type: "Donation",
      title: "Winter shelter kit",
      amount: "$280",
      status: "Completed",
      actor: "Sofia Kim",
      date: "Jan 22, 2026"
    },
    {
      id: "L-1019",
      type: "Loan Request",
      title: "Marketing push for studio",
      amount: "$4,200",
      status: "Approved",
      actor: "Mason Hunt",
      date: "Jan 21, 2026"
    }
  ]
};

export const mockLoanRequests = [
  {
    id: "LR-3001",
    title: "Retail inventory restock",
    amount: 4200,
    status: "Pending",
    borrowerName: "Harper Nolan",
    borrowerAvatar: "https://i.pravatar.cc/120?img=32",
    borrowerLocation: "Austin, TX",
    createdAt: "2026-01-21",
    borrowerEmail: "harper@fundmate.com"
  },
  {
    id: "LR-3002",
    title: "Mobile clinic upgrade",
    amount: 12500,
    status: "Approved",
    borrowerName: "Priya Desai",
    borrowerAvatar: "https://i.pravatar.cc/120?img=48",
    borrowerLocation: "Seattle, WA",
    createdAt: "2026-01-19",
    borrowerEmail: "priya@fundmate.com"
  },
  {
    id: "LR-3003",
    title: "Studio lighting equipment",
    amount: 6900,
    status: "Pending",
    borrowerName: "Miguel Torres",
    borrowerAvatar: "https://i.pravatar.cc/120?img=61",
    borrowerLocation: "Miami, FL",
    createdAt: "2026-01-18",
    borrowerEmail: "miguel@fundmate.com"
  },
  {
    id: "LR-3004",
    title: "Organic farm irrigation",
    amount: 15300,
    status: "Rejected",
    borrowerName: "Leila Rahman",
    borrowerAvatar: "https://i.pravatar.cc/120?img=12",
    borrowerLocation: "Boise, ID",
    createdAt: "2026-01-16",
    borrowerEmail: "leila@fundmate.com"
  }
];

export const mockOffers = {
  "LR-3001": [
    { id: "OF-901", lender: "Oakridge Capital", amount: 4200, rate: 5.2, term: "18 months" },
    { id: "OF-902", lender: "Brightline Lending", amount: 4000, rate: 5.8, term: "12 months" }
  ],
  "LR-3002": [
    { id: "OF-903", lender: "Vista Impact", amount: 12500, rate: 4.9, term: "24 months" }
  ],
  "LR-3003": [
    { id: "OF-904", lender: "Harbor Loans", amount: 6900, rate: 6.1, term: "18 months" }
  ]
};

export const mockAgreements = [
  {
    id: "AG-441",
    status: "Active",
    borrower: "Priya Desai",
    lender: "Vista Impact",
    createdAt: "2026-01-05"
  },
  {
    id: "AG-442",
    status: "Overdue",
    borrower: "Harper Nolan",
    lender: "Oakridge Capital",
    createdAt: "2025-12-18"
  },
  {
    id: "AG-443",
    status: "Paid",
    borrower: "Miguel Torres",
    lender: "Harbor Loans",
    createdAt: "2025-12-02"
  }
];

export const mockAgreementDetail = {
  "AG-441": {
    id: "AG-441",
    loanTitle: "Mobile clinic upgrade",
    borrower: "Priya Desai",
    lender: "Vista Impact",
    amount: 12500,
    repaymentPlan: [
      { id: "P-1", dueDate: "2026-02-10", amount: 540, status: "Scheduled" },
      { id: "P-2", dueDate: "2026-03-10", amount: 540, status: "Scheduled" }
    ],
    documents: [
      { id: "DOC-1", name: "Signed agreement", status: "Verified" },
      { id: "DOC-2", name: "KYC summary", status: "Pending" }
    ],
    messages: [
      { id: "MSG-1", sender: "Priya Desai", body: "Uploaded requested invoice files.", time: "Jan 10, 2026" },
      { id: "MSG-2", sender: "Vista Impact", body: "Thanks! Reviewing now.", time: "Jan 10, 2026" }
    ]
  }
};

export const mockCampaigns = [
  {
    id: "CP-88",
    title: "Solar study kits",
    target: 20000,
    raised: 14500,
    status: "Active",
    campaignImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "CP-89",
    title: "Neighborhood food pantry",
    target: 12000,
    raised: 13250,
    status: "Completed",
    campaignImage: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "CP-90",
    title: "Ocean cleanup drones",
    target: 50000,
    raised: 24000,
    status: "Active",
    campaignImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
  }
];

export const mockCampaignDetails = {
  "CP-88": {
    id: "CP-88",
    title: "Solar study kits",
    description: "Distributing solar study kits to rural students with off-grid power needs.",
    target: 20000,
    raised: 14500,
    status: "Active"
  },
  "CP-89": {
    id: "CP-89",
    title: "Neighborhood food pantry",
    description: "Monthly food pantry restock and volunteer coordination.",
    target: 12000,
    raised: 13250,
    status: "Completed"
  },
  "CP-90": {
    id: "CP-90",
    title: "Ocean cleanup drones",
    description: "Deploying drones to identify and collect floating waste.",
    target: 50000,
    raised: 24000,
    status: "Active"
  }
};

export const mockDonations = {
  "CP-88": [
    { id: "DN-401", donor: "Leah Moore", amount: 180, date: "2026-01-20" },
    { id: "DN-402", donor: "Andre Silva", amount: 520, date: "2026-01-18" }
  ],
  "CP-89": [
    { id: "DN-403", donor: "Jules Park", amount: 300, date: "2026-01-16" }
  ],
  "CP-90": [
    { id: "DN-404", donor: "Vera Ito", amount: 780, date: "2026-01-14" }
  ]
};

export const mockAllDonations = [
  { id: "DN-401", campaign: "Solar study kits", donor: "Leah Moore", amount: 180, date: "2026-01-20" },
  { id: "DN-402", campaign: "Solar study kits", donor: "Andre Silva", amount: 520, date: "2026-01-18" },
  { id: "DN-403", campaign: "Neighborhood food pantry", donor: "Jules Park", amount: 300, date: "2026-01-16" },
  { id: "DN-404", campaign: "Ocean cleanup drones", donor: "Vera Ito", amount: 780, date: "2026-01-14" }
];

export const mockBorrowerStats = {
  "LR-3001": { totalBorrowed: 18200, successfulLoans: 3, memberSince: "2021" },
  "LR-3002": { totalBorrowed: 26000, successfulLoans: 5, memberSince: "2020" },
  "LR-3003": { totalBorrowed: 9400, successfulLoans: 2, memberSince: "2022" },
  "LR-3004": { totalBorrowed: 5000, successfulLoans: 1, memberSince: "2023" }
};
