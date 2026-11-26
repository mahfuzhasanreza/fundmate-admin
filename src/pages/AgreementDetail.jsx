import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useToast } from "../components/Toast.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import {
  GUEST_READ_ONLY_MESSAGE,
  getAgreementDetail,
  markPaymentPaid,
  uploadPaymentReceipt,
  rejectPayment
} from "../data/api.js";

export default function AgreementDetail() {
  const { agreementId } = useParams();
  const { pushToast } = useToast();
  const { isGuest } = useAuth();
  const [agreement, setAgreement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setError("");
    getAgreementDetail(agreementId)
      .then((payload) => {
        if (mounted) setAgreement(payload);
      })
      .catch(() => {
        if (mounted) setError("Unable to load agreement.");
        pushToast("Failed to load agreement detail.", "error");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [agreementId]);

  const updatePaymentStatus = (paymentId, status) => {
    setAgreement((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        repaymentPlan: prev.repaymentPlan.map((payment) =>
          payment.id === paymentId ? { ...payment, status } : payment
        )
      };
    });
  };

  const handlePaymentAction = async (paymentId, action) => {
    setActionId(paymentId);
    try {
      if (action === "mark") {
        await markPaymentPaid(agreementId, paymentId);
        updatePaymentStatus(paymentId, "Paid");
        pushToast("Payment marked as paid.", "success");
      }
      if (action === "receipt") {
        await uploadPaymentReceipt(agreementId, paymentId);
        pushToast("Receipt uploaded successfully.", "success");
      }
      if (action === "reject") {
        await rejectPayment(agreementId, paymentId);
        updatePaymentStatus(paymentId, "Rejected");
        pushToast("Payment rejected and flagged.", "error");
      }
    } catch (err) {
      pushToast(err.message || "Payment action failed.", "error");
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <Loader label="Loading agreement detail..." />;
  }

  if (error) {
    return <p className="text-sm text-ink-600">Agreement detail unavailable.</p>;
  }

  if (!agreement) {
    return <p className="text-sm text-ink-600">Agreement not found.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="card p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <p className="text-sm text-ink-600">{agreement.id}</p>
          <h3 className="text-2xl font-display">{agreement.loanTitle}</h3>
          <p className="text-sm text-ink-600">Borrower: {agreement.borrower}</p>
          <p className="text-sm text-ink-600">Lender: {agreement.lender}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-ink-600">Total amount</p>
          <p className="text-3xl font-display">${agreement.amount.toLocaleString()}</p>
        </div>
      </section>

      <section className="card p-6">
        <h4 className="text-lg font-display">Repayment plan</h4>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-600">
                <th className="py-3 px-4">Due date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-200">
              {agreement.repaymentPlan.map((payment) => (
                <tr key={payment.id}>
                  <td className="py-3 px-4">{payment.dueDate}</td>
                  <td className="py-3 px-4 font-semibold">${payment.amount}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={payment.status} />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handlePaymentAction(payment.id, "mark")}
                        disabled={isGuest || actionId === payment.id}
                        title={isGuest ? GUEST_READ_ONLY_MESSAGE : undefined}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Mark paid
                      </button>
                      <button
                        onClick={() => handlePaymentAction(payment.id, "receipt")}
                        disabled={isGuest || actionId === payment.id}
                        title={isGuest ? GUEST_READ_ONLY_MESSAGE : undefined}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Upload receipt
                      </button>
                      <button
                        onClick={() => handlePaymentAction(payment.id, "reject")}
                        disabled={isGuest || actionId === payment.id}
                        title={isGuest ? GUEST_READ_ONLY_MESSAGE : undefined}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Reject payment
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card p-6">
          <h4 className="text-lg font-display">Documents</h4>
          <ul className="mt-4 space-y-3">
            {agreement.documents.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between border border-sand-200 rounded-xl p-3">
                <div>
                  <p className="font-semibold">{doc.name}</p>
                  <p className="text-xs text-ink-600">{doc.id}</p>
                </div>
                <StatusBadge status={doc.status} />
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h4 className="text-lg font-display">Messages</h4>
          <div className="mt-4 space-y-4">
            {agreement.messages.map((msg) => (
              <div key={msg.id} className="border border-sand-200 rounded-xl p-3">
                <p className="text-sm font-semibold">{msg.sender}</p>
                <p className="text-sm text-ink-600">{msg.body}</p>
                <p className="text-xs text-ink-600 mt-2">{msg.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
