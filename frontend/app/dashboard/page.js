"use client";

import Link from "next/link";
import { useAuth } from "../providers";
import { ProtectedRoute } from "../components/ProtectedRoute";

function DashboardContent() {
  const { user } = useAuth();

  const cardStyle = {
    borderRadius: "12px",
    border: "none",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const cardHoverStyle = {
    transform: "translateY(-8px)",
    boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
  };

  const buttonPrimary = {
    backgroundColor: "#4f46e5",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1.5rem",
    fontWeight: "500",
    transition: "all 0.3s",
  };

  const buttonSuccess = {
    backgroundColor: "#10b981",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1.5rem",
    fontWeight: "500",
    transition: "all 0.3s",
  };

  return (
    <div style={{ padding: "2rem 0" }}>
      <div style={{ marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", color: "#0f172a" }}>
          Dashboard
        </h1>
        <p style={{ color: "#64748b", fontSize: "1rem", marginTop: "0.5rem" }}>
          Welcome back,{" "}
          <strong style={{ color: "#1e293b" }}>{user?.name}</strong>
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
          marginBottom: "3rem",
        }}
      >
        <div
          className="card"
          style={{
            borderLeft: "4px solid #3b82f6",
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow =
              "0 10px 25px rgba(59, 130, 246, 0.15)";
            e.currentTarget.style.transform = "translateY(-4px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "0 1px 2px rgba(0, 0, 0, 0.05)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <div style={{ padding: "1.5rem" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                backgroundColor: "#dbeafe",
                borderRadius: "10px",
                margin: "0 0 1rem 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "#3b82f6",
              }}
            >
              ∴
            </div>
            <h5
              style={{
                fontWeight: "700",
                marginBottom: "0.5rem",
                color: "#0f172a",
                fontSize: "1.1rem",
              }}
            >
              Employees
            </h5>
            <p
              style={{
                color: "#64748b",
                marginBottom: "1.5rem",
                fontSize: "0.9rem",
              }}
            >
              Manage and track employee data
            </p>
            <Link href="/employees" className="btn btn-primary w-100">
              View Employees
            </Link>
          </div>
        </div>

        {user?.role === "admin" && (
          <div
            className="card"
            style={{
              borderLeft: "4px solid #22c55e",
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 10px 25px rgba(34, 197, 94, 0.15)";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 1px 2px rgba(0, 0, 0, 0.05)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{ padding: "1.5rem" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  backgroundColor: "#dcfce7",
                  borderRadius: "10px",
                  margin: "0 0 1rem 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#22c55e",
                }}
              >
                ◊
              </div>
              <h5
                style={{
                  fontWeight: "700",
                  marginBottom: "0.5rem",
                  color: "#0f172a",
                  fontSize: "1.1rem",
                }}
              >
                Users
              </h5>
              <p
                style={{
                  color: "#64748b",
                  marginBottom: "1.5rem",
                  fontSize: "0.9rem",
                }}
              >
                Manage system users and permissions
              </p>
              <Link href="/users" className="btn btn-success w-100">
                Manage Users
              </Link>
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: "2rem" }}>
        <div
          className="card"
          style={{
            borderTop: "2px solid #3b82f6",
          }}
        >
          <div style={{ padding: "1.5rem" }}>
            <h5 className="fw-700 mb-3" style={{ color: "#0f172a" }}>
              Account Information
            </h5>
            <div className="row">
              <div className="col-md-6">
                <p style={{ color: "#64748b", fontSize: "0.9rem" }}>
                  <strong style={{ color: "#1e293b" }}>Role:</strong>{" "}
                  <span className="badge bg-primary">
                    {user?.role?.toUpperCase()}
                  </span>
                </p>
              </div>
              <div className="col-md-6">
                <p style={{ color: "#64748b", fontSize: "0.9rem" }}>
                  <strong style={{ color: "#1e293b" }}>Email:</strong>{" "}
                  {user?.email}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
