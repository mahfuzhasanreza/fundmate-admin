import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Table from "../components/Table.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import Filters from "../components/Filters.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useToast } from "../components/Toast.jsx";
import { getLoanRequests } from "../data/api.js";

const statuses = ["Pending", "Approved", "Rejected", "Active"];

export default function Loans() {
  const [status, setStatus] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { pushToast } = useToast();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");
    getLoanRequests({ status, userEmail })
      .then((payload) => {
        if (mounted) setData(payload);
      })
      .catch(() => {
        if (mounted) setError("Unable to load loan requests.");
        pushToast("Failed to load loan requests.", "error");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [status, userEmail]);

  return (
    <div className="flex flex-col gap-6">
      <div className="card p-6 flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-display">Loan requests</h3>
          <p className="text-sm text-ink-600">Manage incoming borrower loan requests.</p>
        </div>
        <Filters
          status={status}
          onStatusChange={setStatus}
          userEmail={userEmail}
          onEmailChange={setUserEmail}
          statuses={statuses}
        />
      </div>

      <div className="card p-6">
        {loading ? (
          <Loader label="Loading loan requests..." />
        ) : error ? (
          <EmptyState
            title="Loan requests unavailable"
            description="We could not load loan requests. Verify the API and try again."
          />
        ) : (
          <Table
            columns={["Title", "Amount", "Status", "Borrower", "Created", "Action"]}
            data={data}
            renderRow={(loan) => (
              <tr key={loan.id}>
                <td className="py-3 px-4">
                  <p className="font-semibold">{loan.title}</p>
                  <p className="text-xs text-ink-600">{loan.id}</p>
                </td>
                <td className="py-3 px-4 font-semibold">${loan.amount.toLocaleString()}</td>
                <td className="py-3 px-4">
                  <StatusBadge status={loan.status} />
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <img src={loan.borrowerAvatar} alt={loan.borrowerName} className="w-9 h-9 rounded-full" />
                    <div>
                      <p className="font-semibold">{loan.borrowerName}</p>
                      <p className="text-xs text-ink-600">{loan.borrowerLocation}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-ink-600">{loan.createdAt}</td>
                <td className="py-3 px-4">
                  <Link
                    to={`/admin/loans/${loan.id}`}
                    className="text-sm font-semibold text-accent-600 hover:text-accent-500"
                  >
                    View detail
                  </Link>
                </td>
              </tr>
            )}
          />
        )}
      </div>
    </div>
  );
}
