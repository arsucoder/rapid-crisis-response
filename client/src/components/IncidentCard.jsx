import { Link } from "react-router-dom";

function getStatusColor(status) {
  if (status === "Resolved") return "bg-emerald-100 text-emerald-700";
  if (status === "In Progress") return "bg-amber-100 text-amber-700";
  return "bg-rose-100 text-rose-700";
}

function IncidentCard({ incident }) {
  return (
    <article className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-stone-900">{incident.title}</h3>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(incident.status)}`}>
          {incident.status}
        </span>
      </div>

      <p className="mb-4 line-clamp-3 text-sm text-stone-600">{incident.description}</p>

      <div className="mb-4 grid gap-2 text-sm text-stone-600 sm:grid-cols-2">
        <p>
          <span className="font-medium text-stone-800">Category:</span> {incident.category}
        </p>
        <p>
          <span className="font-medium text-stone-800">Priority:</span> {incident.priority}
        </p>
        <p>
          <span className="font-medium text-stone-800">Location:</span> {incident.location}
        </p>
        <p>
          <span className="font-medium text-stone-800">Reporter:</span> {incident.createdByName}
        </p>
      </div>

      <Link
        to={`/incidents/${incident.id}`}
        className="inline-flex rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
      >
        View Details
      </Link>
    </article>
  );
}

export default IncidentCard;
