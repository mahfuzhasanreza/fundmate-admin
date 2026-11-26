import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import Loader from "../components/Loader.jsx";
import { useToast } from "../components/Toast.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import {
  GUEST_READ_ONLY_MESSAGE,
  getLoanRequestById,
  getLoanOffers,
  acceptLoanOffer
} from "../data/api.js";

export default function LoanDetail() {
  const { id } = useParams();
  const { pushToast } = useToast();
  const { isGuest } = useAuth();
  const [loan, setLoan] = useState(null);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");
    Promise.allSettled([getLoanRequestById(id), getLoanOffers(id)])
      .then(([loanResult, offersResult]) => {
        if (!mounted) return;
        if (loanResult.status === "fulfilled") {
          setLoan(loanResult.value);
        } else {
          setError("Unable to load loan details.");
          pushToast("Failed to load loan detail.", "error");
        }
        if (offersResult.status === "fulfilled") {
          setOffers(offersResult.value);
        } else {
          pushToast("Failed to load offers.", "error");
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleAccept = async (offerId) => {
    setActionId(offerId);
    try {
      await acceptLoanOffer(id, offerId);
      pushToast("Offer accepted. Agreement draft created.", "success");
    } catch (err) {
      pushToast(err.message || "Could not accept offer.", "error");
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <Loader label="Loading loan detail..." />;
  }

  if (error) {
    return <p className="text-sm text-ink-600">Loan details are unavailable.</p>;
  }

  if (!loan) {
    return <p className="text-sm text-ink-600">Loan request not found.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="card p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <p className="text-sm text-ink-600">{loan.id}</p>
          <h3 className="text-2xl font-display">{loan.title}</h3>
          <div className="flex items-center gap-3 mt-2">
            <StatusBadge status={loan.status} />
            <span className="text-sm text-ink-600">Requested {loan.createdAt}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-ink-600">Requested amount</p>
          <p className="text-3xl font-display">${loan.amount.toLocaleString()}</p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-6">
          <h4 className="text-lg font-display">Borrower profile</h4>
          <div className="flex items-center gap-4 mt-4">
            <img src={loan.borrowerAvatar} alt={loan.borrowerName} className="w-16 h-16 rounded-full" />
            <div>
              <p className="text-lg font-semibold">{loan.borrowerName}</p>
              <p className="text-sm text-ink-600">{loan.borrowerLocation}</p>
              <p className="text-xs text-ink-600">{loan.borrowerEmail}</p>
            </div>
          </div>
          {loan.borrowerStats && (
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div>
                <p className="text-xs text-ink-600">Total borrowed</p>
                <p className="text-lg font-semibold">
                  ${loan.borrowerStats.totalBorrowed.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-600">Successful loans</p>
                <p className="text-lg font-semibold">{loan.borrowerStats.successfulLoans}</p>
              </div>
              <div>
                <p className="text-xs text-ink-600">Member since</p>
                <p className="text-lg font-semibold">{loan.borrowerStats.memberSince}</p>
              </div>
            </div>
          )}
        </div>
        <div className="card p-6">
          <h4 className="text-lg font-display">Loan summary</h4>
          <div className="mt-4 space-y-3 text-sm text-ink-600">
            <p>Loan purpose: {loan.title}</p>
            <p>Current status: {loan.status}</p>
            <p>Borrower location: {loan.borrowerLocation}</p>
          </div>
        </div>
      </section>

      <section className="card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-display">Offers</h4>
            <p className="text-sm text-ink-600">Select the best offer to create an agreement.</p>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {offers.length === 0 ? (
            <p className="text-sm text-ink-600">No offers yet for this loan.</p>
          ) : (
            offers.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-sand-200 rounded-2xl p-4"
              >
                <div>
                  <p className="font-semibold">{offer.lender}</p>
                  <p className="text-sm text-ink-600">
                    {offer.amount
                      ? `$${offer.amount.toLocaleString()}`
                      : "Amount pending"}{" "}
                    {offer.rate ? `• ${offer.rate}% APR` : ""}{" "}
                    {offer.term ? `• ${offer.term}` : ""}{" "}
                    {offer.status ? `• ${offer.status}` : ""}
                  </p>
                </div>
                <button
                  onClick={() => handleAccept(offer.id)}
                  disabled={isGuest || actionId === offer.id}
                  title={isGuest ? GUEST_READ_ONLY_MESSAGE : undefined}
                  className="px-4 py-2 rounded-full bg-accent-600 text-white text-sm font-semibold disabled:opacity-60"
                >
                  {actionId === offer.id ? "Accepting..." : "Accept offer"}
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
