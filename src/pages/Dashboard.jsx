import { useEffect, useState } from "react";
import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useToast } from "../components/Toast.jsx";
import { getDashboardOverview } from "../data/api.js";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { pushToast } = useToast();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");
    getDashboardOverview()
      .then((payload) => {
        if (mounted) setData(payload);
      })
      .catch(() => {
        if (mounted) setError("Unable to load dashboard data.");
        pushToast("Failed to load dashboard data.", "error");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <Loader label="Loading overview metrics..." />;
  }

  if (error) {
    return (
      <EmptyState
        title="Dashboard unavailable"
        description="We could not load the overview metrics. Check the API and try again."
      />
    );
  }

  if (!data) {
    return <p className="text-sm text-ink-600">No data available.</p>;
  }

  const kpis = data.kpis;

  return (
    <div className="flex flex-col gap-8">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card
          title="Total loan requests"
          value={kpis.totalLoanRequests}
          subtitle="Quarter to date"
          accent="bg-accent-500/10 text-accent-600"
        />
        <Card
          title="Active loans"
          value={kpis.activeLoans}
          subtitle="API pending"
          accent="bg-blue-100 text-blue-700"
        />
        <Card
          title="Total campaigns"
          value={kpis.totalCampaigns}
          subtitle="Live + draft"
          accent="bg-slate-100 text-slate-700"
        />
        <Card
          title="Total donations"
          value={kpis.totalDonations}
          subtitle="API pending"
          accent="bg-emerald-100 text-emerald-700"
        />
        <Card
          title="Total offers"
          value={kpis.totalOffers}
          subtitle="API pending"
          accent="bg-amber-100 text-amber-700"
        />
        <Card
          title="Total agreements"
          value={kpis.totalAgreements}
          subtitle="API pending"
          accent="bg-rose-100 text-rose-700"
        />
      </section>

      <section className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-display">Recent activity</h3>
            <p className="text-sm text-ink-600">Latest loans, campaigns, and donations.</p>
          </div>
          <button className="text-sm font-semibold text-accent-600">View all</button>
        </div>
        {data.recentActivity.length === 0 ? (
          <p className="text-sm text-ink-600">No recent activity yet.</p>
        ) : (
          <Table
            columns={["ID", "Type", "Title", "Amount", "Status", "Actor", "Date"]}
            data={data.recentActivity}
            renderRow={(item) => (
              <tr key={item.id} className="text-ink-900">
                <td className="py-3 px-4 font-semibold">{item.id}</td>
                <td className="py-3 px-4 text-ink-600">{item.type}</td>
                <td className="py-3 px-4">{item.title}</td>
                <td className="py-3 px-4 font-semibold">{item.amount}</td>
                <td className="py-3 px-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="py-3 px-4">{item.actor}</td>
                <td className="py-3 px-4 text-ink-600">{item.date}</td>
              </tr>
            )}
          />
        )}
      </section>
    </div>
  );
}
