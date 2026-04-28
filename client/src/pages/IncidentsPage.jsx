import { useEffect, useState } from "react";
import api from "../api/api";
import IncidentCard from "../components/IncidentCard";

function IncidentsPage() {
  const [incidents, setIncidents] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await api.get("/incidents", {
          params: { search, status },
        });
        setIncidents(response.data);
      } catch (error) {
        setError("Could not load incidents.");
      }
    };

    fetchIncidents();
  }, [search, status]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-brand-600">Incident List</p>
          <h1 className="mt-2 text-3xl font-semibold text-stone-900">Track all active crisis reports</h1>
        </div>
      </div>

      <div className="grid gap-4 rounded-lg border border-stone-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Search</label>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title, location, category"
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Filter by Status</label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full rounded-md border border-stone-300 px-4 py-2 outline-none focus:border-brand-500"
          >
            <option value="All">All</option>
            <option value="Reported">Reported</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {error && <p className="rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      {incidents.length === 0 ? (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-10 text-center text-stone-600">
          No incidents matched your current filters.
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {incidents.map((incident) => (
            <IncidentCard key={incident.id} incident={incident} />
          ))}
        </div>
      )}
    </section>
  );
}

export default IncidentsPage;
