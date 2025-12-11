"use client";

import Link from "next/link";
import { useAuth } from "./providers";

export default function Home() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "70vh",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: "700",
              color: "#0f172a",
              marginBottom: "1rem",
            }}
          >
            Welcome to Employee Management
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#64748b",
              marginBottom: "2rem",
            }}
          >
            Professional Employee Management System
          </p>
          <Link href="/login" className="btn btn-primary btn-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", color: "#0f172a" }}>
          Welcome, {user.name}
        </h1>
        <p style={{ color: "#64748b", marginTop: "0.5rem" }}>
          Role:{" "}
          <span className="badge bg-primary">{user.role.toUpperCase()}</span>
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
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
            <h5
              style={{
                fontWeight: "700",
                color: "#0f172a",
                marginBottom: "0.5rem",
              }}
            >
              Employees
            </h5>
            <p
              style={{
                color: "#64748b",
                marginBottom: "1.5rem",
                fontSize: "0.95rem",
              }}
            >
              Manage employee information and profiles
            </p>
            <Link href="/employees" className="btn btn-primary w-100">
              Manage Employees
            </Link>
          </div>
        </div>

        {user.role === "admin" && (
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
              <h5
                style={{
                  fontWeight: "700",
                  color: "#0f172a",
                  marginBottom: "0.5rem",
                }}
              >
                Users
              </h5>
              <p
                style={{
                  color: "#64748b",
                  marginBottom: "1.5rem",
                  fontSize: "0.95rem",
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
    </div>
  );
}
