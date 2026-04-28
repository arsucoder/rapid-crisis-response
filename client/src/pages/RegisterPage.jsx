import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import AuthLayout from "../components/AuthLayout";

function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/register", formData);
      localStorage.setItem("auth", JSON.stringify(response.data));
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <AuthLayout
      eyebrow="Rapid Crisis Response"
      title="Create an account for your emergency response team"
      description="Register as hospitality staff or a venue manager so you can report incidents quickly, share updates, and keep response efforts coordinated."
      sideTitle="A clearer front door for the whole platform"
      sidePoints={[
        {
          title: "Two simple roles",
          text: "Staff can report and manage their own incidents. Managers can oversee and coordinate more broadly.",
        },
        {
          title: "Beginner-friendly flow",
          text: "Create an account, sign in, and start reporting incidents without any complicated setup.",
        },
        {
          title: "One shared record",
          text: "Each incident stays visible with category, priority, location, status, and contact details.",
        },
      ]}
    >
      {error && <p className="mb-4 rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-brand-500"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-brand-500"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-brand-500"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-brand-500"
          >
            <option value="staff">Staff</option>
            <option value="manager">Manager</option>
          </select>
        </div>

        <button className="w-full rounded-xl bg-brand-600 px-4 py-3 font-medium text-white transition hover:bg-brand-700">
          Register
        </button>
      </form>

      <p className="mt-5 text-sm text-stone-600">
        Already have an account?{" "}
        <Link to="/" className="font-medium text-brand-700">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}

export default RegisterPage;
