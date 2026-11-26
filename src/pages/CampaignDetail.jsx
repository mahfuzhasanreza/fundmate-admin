import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useToast } from "../components/Toast.jsx";
import { useAuth } from "../auth/AuthContext.jsx";
import {
  GUEST_READ_ONLY_MESSAGE,
  getCampaignDetail,
  getCampaignDonations,
  createCampaignDonation,
  deleteCampaignDonation
} from "../data/api.js";

export default function CampaignDetail() {
  const { id } = useParams();
  const { pushToast } = useToast();
  const { isGuest } = useAuth();
  const [campaign, setCampaign] = useState(null);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ donor: "", amount: "", date: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setError("");
    Promise.allSettled([getCampaignDetail(id), getCampaignDonations(id)])
      .then(([campaignResult, donationResult]) => {
        if (!mounted) return;
        if (campaignResult.status === "fulfilled") {
          setCampaign(campaignResult.value);
        } else {
          setError("Unable to load campaign.");
          pushToast("Failed to load campaign detail.", "error");
        }
        if (donationResult.status === "fulfilled") {
          setDonations(donationResult.value);
        } else {
          pushToast("Failed to load donations.", "error");
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleAddDonation = async (event) => {
    event.preventDefault();
    const payload = {
      donorName: form.donor,
      amount: Number(form.amount),
      message: "",
      date: form.date || new Date().toISOString().slice(0, 10)
    };
    try {
      const result = await createCampaignDonation(id, payload);
      setDonations((prev) => [result, ...prev]);
      setCampaign((prev) => ({ ...prev, raised: prev.raised + payload.amount }));
      setForm({ donor: "", amount: "", date: "" });
      pushToast("Donation added successfully.", "success");
    } catch (err) {
      pushToast(err.message || "Could not add donation.", "error");
    }
  };

  const handleDelete = async (donationId, amount) => {
    try {
      await deleteCampaignDonation(id, donationId);
      setDonations((prev) => prev.filter((item) => item.id !== donationId));
      setCampaign((prev) => ({ ...prev, raised: Math.max(prev.raised - amount, 0) }));
      pushToast("Donation deleted.", "error");
    } catch (err) {
      pushToast(err.message || "Could not delete donation.", "error");
    }
  };

  if (loading) {
    return <Loader label="Loading campaign detail..." />;
  }

  if (error) {
    return <p className="text-sm text-ink-600">Campaign detail unavailable.</p>;
  }

  if (!campaign) {
    return <p className="text-sm text-ink-600">Campaign not found.</p>;
  }

  const progress = Math.min((campaign.raised / campaign.target) * 100, 100);

  return (
    <div className="flex flex-col gap-6">
      <section className="card p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-sm text-ink-600">{campaign.id}</p>
            <h3 className="text-2xl font-display">{campaign.title}</h3>
            <p className="text-sm text-ink-600 mt-2">{campaign.description}</p>
            <div className="mt-3">
              <StatusBadge status={campaign.status} />
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-ink-600">Raised</p>
            <p className="text-3xl font-display">${campaign.raised.toLocaleString()}</p>
            <p className="text-xs text-ink-600">Target ${campaign.target.toLocaleString()}</p>
          </div>
        </div>
        <div className="mt-6">
          <div className="h-2 bg-sand-200 rounded-full overflow-hidden">
            <div className="h-full bg-accent-500" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex justify-between text-xs text-ink-600 mt-2">
            <span>{progress.toFixed(1)}% funded</span>
            <span>${campaign.target.toLocaleString()} goal</span>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-display">Donations</h4>
              <p className="text-sm text-ink-600">Latest contributions for this campaign.</p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {donations.length === 0 ? (
              <p className="text-sm text-ink-600">No donations yet.</p>
            ) : (
              donations.map((donation) => (
                <div
                  key={donation.id}
                  className="flex items-center justify-between border border-sand-200 rounded-xl p-3"
                >
                  <div>
                    <p className="font-semibold">{donation.donor}</p>
                    <p className="text-xs text-ink-600">{donation.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-semibold">${donation.amount}</p>
                    <button
                      onClick={() => handleDelete(donation.id, donation.amount)}
                      disabled={isGuest}
                      title={isGuest ? GUEST_READ_ONLY_MESSAGE : undefined}
                      className="text-xs font-semibold text-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card p-6">
          <h4 className="text-lg font-display">Add donation</h4>
          <form onSubmit={handleAddDonation} className="mt-4 space-y-3">
            <div>
              <label className="text-xs font-semibold text-ink-600">Donor name</label>
              <input
                name="donor"
                value={form.donor}
                onChange={handleChange}
                required
                className="mt-1 w-full bg-white border border-sand-200 rounded-xl px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-600">Amount</label>
              <input
                name="amount"
                value={form.amount}
                onChange={handleChange}
                type="number"
                required
                className="mt-1 w-full bg-white border border-sand-200 rounded-xl px-4 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-600">Date</label>
              <input
                name="date"
                value={form.date}
                onChange={handleChange}
                type="date"
                className="mt-1 w-full bg-white border border-sand-200 rounded-xl px-4 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isGuest}
              title={isGuest ? GUEST_READ_ONLY_MESSAGE : undefined}
              className="w-full py-2 rounded-full bg-accent-600 text-white text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Upload donation
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
