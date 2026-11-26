import { useEffect, useState } from "react";
import Table from "../components/Table.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useToast } from "../components/Toast.jsx";
import { getAllDonations } from "../data/api.js";

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { pushToast } = useToast();

  useEffect(() => {
    let mounted = true;
    setError("");
    getAllDonations()
      .then((payload) => {
        if (mounted) setDonations(payload);
      })
      .catch(() => {
        if (mounted) setError("Unable to load donations.");
        pushToast("Failed to load donations.", "error");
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
        <h3 className="text-lg font-display">Donations</h3>
        <p className="text-sm text-ink-600">All donations across campaigns.</p>
      </div>
      {loading ? (
        <Loader label="Loading donations..." />
      ) : error ? (
        <EmptyState
          title="Donations unavailable"
          description="We could not load donations. Verify the API and try again."
        />
      ) : (
        <Table
          columns={["Campaign", "Donor", "Amount", "Date"]}
          data={donations}
          renderRow={(donation) => (
            <tr key={donation.id}>
              <td className="py-3 px-4 font-semibold">{donation.campaign}</td>
              <td className="py-3 px-4">{donation.donor}</td>
              <td className="py-3 px-4 font-semibold">${donation.amount}</td>
              <td className="py-3 px-4 text-ink-600">{donation.date}</td>
            </tr>
          )}
        />
      )}
    </div>
  );
}
