"use client";

import { useState, useEffect } from "react";
import { usersAPI } from "../utils/api";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { useAuth } from "../providers";
import { useRouter } from "next/navigation";

function UsersContent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.role !== "admin") {
      router.push("/dashboard");
      return;
    }
    fetchUsers();
  }, [user, router]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await usersAPI.getAll();
      setUsers(response.data.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const updateData = { ...formData };
        if (!updateData.password) delete updateData.password;
        await usersAPI.update(editingId, updateData);
      } else {
        await usersAPI.create(formData);
      }
      setFormData({ name: "", email: "", password: "", role: "user" });
      setEditingId(null);
      setShowModal(false);
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save user");
    }
  };

  const handleEdit = (userData) => {
    setFormData({
      name: userData.name,
      email: userData.email,
      password: "",
      role: userData.role,
    });
    setEditingId(userData.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      try {
        await usersAPI.delete(id);
        fetchUsers();
      } catch (err) {
        setError(err.response?.data?.message || "Failed to delete user");
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData({ name: "", email: "", password: "", role: "user" });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          marginBottom: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "#0f172a",
              marginBottom: "0.5rem",
            }}
          >
            Users Management
          </h1>
          <p style={{ color: "#64748b" }}>
            Manage system users and their access roles
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
          style={{ fontWeight: "600" }}
        >
          Add User
        </button>
      </div>

      {error && (
        <div
          style={{
            backgroundColor: "#fee2e2",
            color: "#991b1b",
            padding: "1rem",
            borderRadius: "8px",
            marginBottom: "1.5rem",
            border: "1px solid #fecaca",
          }}
        >
          <strong>Error!</strong> {error}
          <button
            type="button"
            onClick={() => setError("")}
            style={{
              float: "right",
              background: "none",
              border: "none",
              color: "#991b1b",
              cursor: "pointer",
              fontSize: "1.25rem",
            }}
          >
            ×
          </button>
        </div>
      )}

      <div
        className="card"
        style={{
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead
              style={{
                backgroundColor: "#f8fafc",
                borderBottom: "2px solid #e2e8f0",
              }}
            >
              <tr>
                <th
                  style={{
                    fontWeight: "700",
                    color: "#0f172a",
                    padding: "1rem",
                  }}
                >
                  Name
                </th>
                <th
                  style={{
                    fontWeight: "700",
                    color: "#0f172a",
                    padding: "1rem",
                  }}
                >
                  Email
                </th>
                <th
                  style={{
                    fontWeight: "700",
                    color: "#0f172a",
                    padding: "1rem",
                  }}
                >
                  Role
                </th>
                <th
                  style={{
                    fontWeight: "700",
                    color: "#0f172a",
                    padding: "1rem",
                  }}
                >
                  Created Date
                </th>
                <th
                  style={{
                    fontWeight: "700",
                    color: "#0f172a",
                    padding: "1rem",
                    textAlign: "center",
                  }}
                  width="140"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    style={{
                      textAlign: "center",
                      padding: "2rem",
                      color: "#64748b",
                    }}
                  >
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                    <td
                      style={{
                        padding: "1rem",
                        color: "#0f172a",
                        fontWeight: "500",
                      }}
                    >
                      {u.name}
                    </td>
                    <td
                      style={{
                        padding: "1rem",
                        color: "#64748b",
                        fontFamily: "monospace",
                        fontSize: "0.9rem",
                      }}
                    >
                      {u.email}
                    </td>
                    <td style={{ padding: "1rem" }}>
                      <span
                        style={{
                          padding: "0.25rem 0.75rem",
                          borderRadius: "4px",
                          fontSize: "0.85rem",
                          fontWeight: "600",
                          backgroundColor:
                            u.role === "admin" ? "#ef4444" : "#64748b",
                          color: "white",
                          display: "inline-block",
                        }}
                      >
                        {u.role.toUpperCase()}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "1rem",
                        color: "#64748b",
                        fontSize: "0.9rem",
                      }}
                    >
                      {new Date(u.created_at).toLocaleDateString("id-ID", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </td>
                    <td style={{ padding: "1rem", textAlign: "center" }}>
                      <button
                        style={{
                          padding: "0.4rem 0.8rem",
                          marginRight: "0.5rem",
                          backgroundColor: "#f59e0b",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          fontSize: "0.85rem",
                          fontWeight: "500",
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = "#d97706";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = "#f59e0b";
                        }}
                        onClick={() => handleEdit(u)}
                        title="Edit user"
                      >
                        Edit
                      </button>
                      <button
                        style={{
                          padding: "0.4rem 0.8rem",
                          backgroundColor: "#ef4444",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          fontSize: "0.85rem",
                          fontWeight: "500",
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = "#dc2626";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = "#ef4444";
                        }}
                        onClick={() => handleDelete(u.id)}
                        title="Delete user"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <div
        style={{
          display: showModal ? "flex" : "none",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            width: "90%",
            maxWidth: "500px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          }}
        >
          <div
            style={{
              padding: "1.5rem",
              borderBottom: "1px solid #e2e8f0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h5
              style={{
                margin: 0,
                fontWeight: "700",
                color: "#0f172a",
                fontSize: "1.25rem",
              }}
            >
              {editingId ? "Edit User" : "Add New User"}
            </h5>
            <button
              onClick={closeModal}
              style={{
                background: "none",
                border: "none",
                color: "#64748b",
                cursor: "pointer",
                fontSize: "1.5rem",
              }}
            >
              ×
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div style={{ padding: "1.5rem" }}>
              <div style={{ marginBottom: "1rem" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "600",
                    color: "#0f172a",
                  }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                  }}
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "600",
                    color: "#0f172a",
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                  }}
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email"
                  required
                />
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "600",
                    color: "#0f172a",
                  }}
                >
                  Password{" "}
                  {editingId && (
                    <span
                      style={{
                        fontWeight: "400",
                        color: "#64748b",
                        fontSize: "0.85rem",
                      }}
                    >
                      (leave blank to keep current)
                    </span>
                  )}
                </label>
                <input
                  type="password"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                  }}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter password (min. 6 characters)"
                  required={!editingId}
                />
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "600",
                    color: "#0f172a",
                  }}
                >
                  Role / Access Level
                </label>
                <select
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                  }}
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                >
                  <option value="user">Regular User</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>
            </div>
            <div
              style={{
                padding: "1.5rem",
                borderTop: "1px solid #e2e8f0",
                display: "flex",
                gap: "1rem",
                justifyContent: "flex-end",
              }}
            >
              <button
                type="button"
                onClick={closeModal}
                style={{
                  padding: "0.75rem 1.5rem",
                  backgroundColor: "#f1f5f9",
                  color: "#0f172a",
                  border: "1px solid #e2e8f0",
                  borderRadius: "6px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#e2e8f0";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#f1f5f9";
                }}
              >
                Close
              </button>
              <button
                type="submit"
                style={{
                  padding: "0.75rem 1.5rem",
                  backgroundColor: "#22c55e",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#16a34a";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#22c55e";
                }}
              >
                {editingId ? "Update" : "Create"} User
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function UsersPage() {
  return (
    <ProtectedRoute>
      <UsersContent />
    </ProtectedRoute>
  );
}
