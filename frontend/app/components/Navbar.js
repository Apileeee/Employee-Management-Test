"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../providers";
import { useState } from "react";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    try {
      logout();
      // Use window.location for guaranteed redirect
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        background: "white",
        borderBottom: "1px solid #e2e8f0",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        padding: "1rem 0",
      }}
    >
      <div
        className="container-fluid"
        style={{ paddingLeft: "2rem", paddingRight: "2rem" }}
      >
        <Link
          href="/"
          className="navbar-brand"
          style={{
            fontSize: "1.25rem",
            fontWeight: "700",
            color: "#1e40af",
            letterSpacing: "-0.5px",
          }}
        >
          Employee Management
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ border: "none", boxShadow: "none" }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {user ? (
              <>
                <li className="nav-item">
                  <Link
                    href="/dashboard"
                    className="nav-link"
                    style={{
                      color: "#64748b",
                      transition: "all 0.2s",
                      fontSize: "0.95rem",
                      fontWeight: "500",
                      marginRight: "2rem",
                    }}
                  >
                    Dashboard
                  </Link>
                </li>
                {user.role === "admin" && (
                  <li className="nav-item">
                    <Link
                      href="/users"
                      className="nav-link"
                      style={{
                        color: "#64748b",
                        transition: "all 0.2s",
                        fontSize: "0.95rem",
                        fontWeight: "500",
                        marginRight: "2rem",
                      }}
                    >
                      Users
                    </Link>
                  </li>
                )}
                <li className="nav-item">
                  <Link
                    href="/employees"
                    className="nav-link"
                    style={{
                      color: "#64748b",
                      transition: "all 0.2s",
                      fontSize: "0.95rem",
                      fontWeight: "500",
                      marginRight: "2rem",
                    }}
                  >
                    Employees
                  </Link>
                </li>
                <li className="nav-item">
                  <div style={{ position: "relative" }}>
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#1e293b",
                        fontSize: "0.95rem",
                        fontWeight: "500",
                        cursor: "pointer",
                        padding: "0.5rem 0",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                      className="nav-link"
                    >
                      {user.name}
                      <span style={{ fontSize: "0.75rem" }}>
                        {dropdownOpen ? "▲" : "▼"}
                      </span>
                    </button>
                    {dropdownOpen && (
                      <div
                        style={{
                          position: "absolute",
                          top: "100%",
                          right: 0,
                          backgroundColor: "white",
                          borderRadius: "8px",
                          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                          border: "1px solid #e2e8f0",
                          minWidth: "200px",
                          marginTop: "0.5rem",
                          zIndex: 1000,
                        }}
                      >
                        <div
                          style={{
                            padding: "0.75rem 1rem",
                            borderBottom: "1px solid #e2e8f0",
                            color: "#64748b",
                            fontSize: "0.875rem",
                          }}
                        >
                          {user.email}
                        </div>
                        <button
                          onClick={() => {
                            setDropdownOpen(false);
                            handleLogout();
                          }}
                          style={{
                            width: "100%",
                            padding: "0.75rem 1rem",
                            backgroundColor: "transparent",
                            border: "none",
                            color: "#ef4444",
                            textAlign: "left",
                            cursor: "pointer",
                            fontSize: "0.95rem",
                            fontWeight: "500",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = "#fee2e2";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = "transparent";
                          }}
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link
                  href="/login"
                  className="nav-link"
                  style={{ color: "#3b82f6", fontWeight: "500" }}
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
