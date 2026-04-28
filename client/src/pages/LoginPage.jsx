import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import AuthLayout from "../components/AuthLayout";

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", formData);
      localStorage.setItem("auth", JSON.stringify(response.data));
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Login failed.");
    }
  };

  return (
    <AuthLayout
      eyebrow="Hospitality Safety Platform"
      title="Sign in and coordinate the next response clearly"
      description="Access the incident dashboard, update crisis status, and keep staff aligned with one shared source of truth during emergencies."
      sideTitle="Built for fast, high-stakes coordination"
      sidePoints={[
        {
          title: "Live incident tracking",
          text: "See reported, in-progress, and resolved emergencies in one timeline.",
        },
        {
          title: "Clear responsibility",
          text: "Managers and staff can update incidents without losing context across shifts.",
        },
        {
          title: "Better field reporting",
          text: "Capture location, severity, contact details, and optional photo evidence quickly.",
        },
      ]}
    >
      {error && <p className="mb-4 rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none transition focus:border-brand-500"
            placeholder="staff@example.com"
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
            placeholder="Enter your password"
            required
          />
        </div>

        <button className="w-full rounded-xl bg-brand-600 px-4 py-3 font-medium text-white transition hover:bg-brand-700">
          Login
        </button>
      </form>

      <p className="mt-5 text-sm text-stone-600">
        New here?{" "}
        <Link to="/register" className="font-medium text-brand-700">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
