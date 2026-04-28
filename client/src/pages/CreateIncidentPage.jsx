import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import IncidentForm from "../components/IncidentForm";

const initialFormState = {
  title: "",
  description: "",
  category: "",
  location: "",
  priority: "",
  status: "Reported",
  contactName: "",
  contactPhone: "",
};

function CreateIncidentPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormState);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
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

      await api.post("/incidents", submissionData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/incidents");
    } catch (error) {
      setError(error.response?.data?.message || "Could not create incident.");
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-brand-600">Create Incident</p>
        <h1 className="mt-2 text-3xl font-semibold text-stone-900">Report a new emergency</h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600">
          Use this form to alert your team about a crisis, share its location, and help everyone respond faster.
        </p>
      </div>

      {error && <p className="rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <IncidentForm
        formData={formData}
        handleChange={handleChange}
        handleFileChange={handleFileChange}
        handleSubmit={handleSubmit}
        buttonText="Submit Incident"
      />
    </section>
  );
}

export default CreateIncidentPage;
