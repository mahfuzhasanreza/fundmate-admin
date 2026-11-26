import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Table from "../components/Table.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useToast } from "../components/Toast.jsx";
import { getLoanAgreements } from "../data/api.js";

export default function Agreements() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { pushToast } = useToast();

  useEffect(() => {
    let mounted = true;
    setError("");
    getLoanAgreements()
      .then((payload) => {
        if (mounted) setData(payload);
      })
      .catch(() => {
        if (mounted) setError("Unable to load agreements.");
        pushToast("Failed to load agreements.", "error");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card p-6">
      <div className="mb-4">
        <h3 className="text-lg font-display">Loan agreements</h3>
        <p className="text-sm text-ink-600">Track signed and active repayment agreements.</p>
      </div>
      {loading ? (
        <Loader label="Loading agreements..." />
      ) : error ? (
        <EmptyState
          title="Agreements unavailable"
          description="We could not load agreements. Verify the API and try again."
        />
      ) : (
        <Table
          columns={["Status", "Borrower", "Lender", "Created", "Action"]}
          data={data}
          renderRow={(agreement) => (
            <tr key={agreement.id}>
              <td className="py-3 px-4">
                <StatusBadge status={agreement.status} />
              </td>
              <td className="py-3 px-4 font-semibold">{agreement.borrower}</td>
              <td className="py-3 px-4 text-ink-600">{agreement.lender}</td>
              <td className="py-3 px-4 text-ink-600">{agreement.createdAt}</td>
              <td className="py-3 px-4">
                <Link
                  to={`/admin/agreements/${agreement.id}`}
                  className="text-sm font-semibold text-accent-600"
                >
                  View detail
                </Link>
              </td>
            </tr>
          )}
        />
      )}
    </div>
  );
}
