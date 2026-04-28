import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import IncidentCard from "../components/IncidentCard";

function DashboardPage() {
  const auth = JSON.parse(localStorage.getItem("auth") || "{}");
  const [incidents, setIncidents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await api.get("/incidents");
        setIncidents(response.data);
      } catch (error) {
        setError("Could not load dashboard data.");
      }
    };

    fetchIncidents();
  }, []);

  const reportedCount = incidents.filter((incident) => incident.status === "Reported").length;
  const inProgressCount = incidents.filter((incident) => incident.status === "In Progress").length;
  const resolvedCount = incidents.filter((incident) => incident.status === "Resolved").length;

  return (
    <section className="space-y-6">
      <div className="rounded-xl bg-stone-900 p-6 text-white">
        <p className="text-sm uppercase tracking-wide text-emerald-200">Welcome back</p>
        <h1 className="mt-2 text-3xl font-semibold">{auth.user?.name}</h1>
        <p className="mt-3 max-w-2xl text-sm text-stone-300">
          Monitor emergency reports across the venue, update crisis status, and keep teams aligned during active incidents.
        </p>
      </div>

      {error && <p className="rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-stone-500">Reported</p>
          <p className="mt-2 text-3xl font-semibold text-rose-600">{reportedCount}</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-stone-500">In Progress</p>
          <p className="mt-2 text-3xl font-semibold text-amber-600">{inProgressCount}</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-stone-500">Resolved</p>
          <p className="mt-2 text-3xl font-semibold text-emerald-600">{resolvedCount}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold text-stone-900">Latest incidents</h2>
        <div className="flex gap-3">
          <Link
            to="/incidents"
            className="rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
          >
            View All
          </Link>
          <Link
            to="/incidents/create"
            className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            New Incident
          </Link>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {incidents.slice(0, 4).map((incident) => (
          <IncidentCard key={incident.id} incident={incident} />
        ))}
      </div>

      {incidents.length === 0 && (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-8 text-center text-stone-600">
          No incidents have been reported yet.
        </div>
      )}
    </section>
  );
}

export default DashboardPage;
