import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";
import IncidentForm from "../components/IncidentForm";

function IncidentDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const auth = JSON.parse(localStorage.getItem("auth") || "{}");

  const [incident, setIncident] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    priority: "",
    status: "Reported",
    contactName: "",
    contactPhone: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchIncident = async () => {
      try {
        const response = await api.get(`/incidents/${id}`);
        setIncident(response.data);
        setFormData({
          title: response.data.title,
          description: response.data.description,
          category: response.data.category,
          location: response.data.location,
          priority: response.data.priority,
          status: response.data.status,
          contactName: response.data.contactName,
          contactPhone: response.data.contactPhone,
        });
      } catch (error) {
        setError("Could not load the incident.");
      }
    };

    fetchIncident();
  }, [id]);

  const canManageIncident =
    incident && (auth.user?.id === incident.createdBy || auth.user?.role === "manager");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const submissionData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        submissionData.append(key, value);
      });

      if (selectedFile) {
        submissionData.append("image", selectedFile);
      }

      const response = await api.put(`/incidents/${id}`, submissionData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setIncident(response.data.incident);
      setIsEditing(false);
    } catch (error) {
      setError(error.response?.data?.message || "Could not update the incident.");
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this incident?");

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/incidents/${id}`);
      navigate("/incidents");
    } catch (error) {
      setError(error.response?.data?.message || "Could not delete the incident.");
    }
  };

  if (error && !incident) {
    return <p className="rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>;
  }

  if (!incident) {
    return <p className="text-sm text-stone-600">Loading incident details...</p>;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-brand-600">Incident Details</p>
            <h1 className="mt-2 text-3xl font-semibold text-stone-900">{incident.title}</h1>
            <p className="mt-2 text-sm text-stone-600">{incident.description}</p>
          </div>

          {canManageIncident && (
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                {isEditing ? "Cancel Edit" : "Edit"}
              </button>
              <button
                onClick={handleDelete}
                className="rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-4 text-sm text-stone-700 md:grid-cols-2">
          <p>
            <span className="font-medium text-stone-900">Category:</span> {incident.category}
          </p>
          <p>
            <span className="font-medium text-stone-900">Priority:</span> {incident.priority}
          </p>
          <p>
            <span className="font-medium text-stone-900">Status:</span> {incident.status}
          </p>
          <p>
            <span className="font-medium text-stone-900">Location:</span> {incident.location}
          </p>
          <p>
            <span className="font-medium text-stone-900">Contact Name:</span> {incident.contactName || "Not provided"}
          </p>
          <p>
            <span className="font-medium text-stone-900">Contact Phone:</span> {incident.contactPhone || "Not provided"}
          </p>
          <p>
            <span className="font-medium text-stone-900">Created By:</span> {incident.createdByName} ({incident.createdByRole})
          </p>
          <p>
            <span className="font-medium text-stone-900">Created At:</span>{" "}
            {new Date(incident.createdAt).toLocaleString()}
          </p>
        </div>

        {incident.image && (
          <div className="mt-6">
            <p className="mb-2 text-sm font-medium text-stone-700">Attached Image</p>
            <img
              src={`http://localhost:5000${incident.image}`}
              alt={incident.title}
              className="max-h-96 w-full rounded-lg border border-stone-200 object-cover"
            />
          </div>
        )}
      </div>

      {error && <p className="rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      {isEditing && canManageIncident && (
        <IncidentForm
          formData={formData}
          handleChange={handleChange}
          handleFileChange={handleFileChange}
          handleSubmit={handleUpdate}
          buttonText="Update Incident"
          isEditing={true}
        />
      )}
    </section>
  );
}

export default IncidentDetailsPage;
