"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authAPI } from "../utils/api";
import { useAuth } from "../providers";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.login(formData.email, formData.password);
      const { token, user } = response.data;

      login(user, token);
      router.push("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="row justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
      }}
    >
      <div className="col-md-5 col-lg-4">
        <div
          className="card"
          style={{
            boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
          }}
        >
          <div className="card-body p-5">
            <div className="text-center mb-5">
              <h2
                className="fw-bold mb-2"
                style={{ color: "#0f172a", fontSize: "1.75rem" }}
              >
                Welcome Back
              </h2>
              <p style={{ color: "#64748b", fontSize: "0.95rem" }}>
                Sign in to your account
              </p>
            </div>

            {error && (
              <div
                className="alert alert-danger alert-dismissible fade show"
                role="alert"
                style={{
                  backgroundColor: "#fee2e2",
                  borderColor: "#fecaca",
                  color: "#991b1b",
                }}
              >
                <strong>Error!</strong> {error}
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setError("")}
                  aria-label="Close"
                ></button>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="form-label fw-600"
                  style={{ color: "#0f172a" }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@example.com"
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 fw-bold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>

            <hr className="my-4" />

            <div className="bg-light p-3 rounded-3">
              <p className="text-muted mb-2 small fw-bold">Demo Credentials:</p>
              <div className="small">
                <p className="mb-1">
                  <code>admin@example.com</code>
                </p>
                <p className="mb-0">
                  <code>admin123</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
