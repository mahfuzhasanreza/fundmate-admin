import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useToast } from "../components/Toast.jsx";
import { getCampaigns } from "../data/api.js";

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { pushToast } = useToast();

  useEffect(() => {
    let mounted = true;
    setError("");
    getCampaigns()
      .then((payload) => {
        if (mounted) setCampaigns(payload);
      })
      .catch(() => {
        if (mounted) setError("Unable to load campaigns.");
        pushToast("Failed to load campaigns.", "error");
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
        <h3 className="text-lg font-display">Campaigns</h3>
        <p className="text-sm text-ink-600">Monitor fundraising campaigns and their performance.</p>
      </div>
      {loading ? (
        <Loader label="Loading campaigns..." />
      ) : error ? (
        <EmptyState
          title="Campaigns unavailable"
          description="We could not load campaigns. Verify the API and try again."
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {campaigns.map((campaign) => {
            const progress = Math.min((campaign.raised / campaign.target) * 100, 100);
            return (
              <Link key={campaign.id} to={`/admin/campaigns/${campaign.id}`} className="group">
                <div className="rounded-2xl overflow-hidden border border-sand-200 bg-white/80 shadow-card h-full">
                  <div className="h-40 overflow-hidden">
                    <img
                      src={campaign.campaignImage}
                      alt={campaign.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{campaign.title}</p>
                      <StatusBadge status={campaign.status} />
                    </div>
                    <div>
                      <div className="h-2 bg-sand-200 rounded-full overflow-hidden">
                        <div className="h-full bg-accent-500" style={{ width: `${progress}%` }} />
                      </div>
                      <div className="flex justify-between text-xs text-ink-600 mt-2">
                        <span>${campaign.raised.toLocaleString()} raised</span>
                        <span>${campaign.target.toLocaleString()} target</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
