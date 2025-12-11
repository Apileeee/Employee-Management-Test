"use client";

import { useState, useEffect } from "react";
import { employeesAPI } from "../utils/api";
import { ProtectedRoute } from "../components/ProtectedRoute";

function EmployeesContent() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    photo: null,
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeesAPI.getAll();
      setEmployees(response.data.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!["image/jpeg", "image/jpg"].includes(file.type)) {
        setError("Only JPG/JPEG files are allowed");
        return;
      }

      // Validate file size (300KB)
      if (file.size > 300000) {
        setError("File size must not exceed 300KB");
        return;
      }

      setFormData((prev) => ({ ...prev, photo: file }));

      // Preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("position", formData.position);
      if (formData.photo) {
        formDataToSend.append("photo", formData.photo);
      }

      if (editingId) {
        await employeesAPI.update(editingId, formDataToSend);
      } else {
        await employeesAPI.create(formDataToSend);
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        position: "",
        photo: null,
      });
      setPhotoPreview(null);
      setEditingId(null);
      setShowModal(false);
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save employee");
    }
  };

  const handleEdit = (empData) => {
    setFormData({
      name: empData.name,
      email: empData.email,
      phone: empData.phone,
      position: empData.position,
      photo: null,
    });
    if (empData.photo) {
      setPhotoPreview(`http://localhost:5000/${empData.photo}`);
    }
    setEditingId(empData.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this employee?")) {
      try {
        await employeesAPI.delete(id);
        fetchEmployees();
      } catch (err) {
        setError(err.response?.data?.message || "Failed to delete employee");
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData({ name: "", email: "", phone: "", position: "", photo: null });
    setPhotoPreview(null);
    setError("");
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
            Employees Management
          </h1>
          <p style={{ color: "#64748b" }}>
            Manage your employee database with photos
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
          style={{ fontWeight: "600" }}
        >
          Add Employee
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
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {employees.length === 0 ? (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "2rem",
            }}
          >
            <div style={{ color: "#64748b", marginBottom: "1rem" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}></div>
              <h5
                style={{
                  fontWeight: "600",
                  color: "#0f172a",
                  marginBottom: "0.5rem",
                }}
              >
                No employees found
              </h5>
              <p style={{ marginBottom: "1.5rem" }}>
                Start by adding your first employee
              </p>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
              style={{ fontWeight: "600" }}
            >
              Add First Employee
            </button>
          </div>
        ) : (
          employees.map((emp) => (
            <div
              key={emp.id}
              className="card"
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                overflow: "hidden",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                borderLeft: "4px solid #3b82f6",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(59, 130, 246, 0.15)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 1px 2px rgba(0, 0, 0, 0.05)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  height: "220px",
                  backgroundColor: "#f8fafc",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {emp.photo ? (
                  <img
                    src={`http://localhost:5000/${emp.photo}`}
                    alt={emp.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div style={{ textAlign: "center", color: "#cbd5e1" }}>
                    <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
                      👤
                    </div>
                    <span style={{ color: "#94a3b8" }}>No Photo</span>
                  </div>
                )}
              </div>
              <div style={{ padding: "1.5rem" }}>
                <h5
                  style={{
                    fontWeight: "700",
                    color: "#0f172a",
                    marginBottom: "1rem",
                    fontSize: "1.15rem",
                  }}
                >
                  {emp.name}
                </h5>
                <div style={{ marginBottom: "1rem" }}>
                  <p
                    style={{
                      margin: "0.5rem 0",
                      color: "#64748b",
                      fontSize: "0.9rem",
                    }}
                  >
                    <strong>Position:</strong>
                  </p>
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      color: "#0f172a",
                      fontWeight: "500",
                    }}
                  >
                    {emp.position}
                  </p>
                  <p
                    style={{
                      margin: "0.5rem 0",
                      color: "#64748b",
                      fontSize: "0.9rem",
                    }}
                  >
                    <strong>Email:</strong>
                  </p>
                  <p
                    style={{
                      margin: "0 0 0.5rem 0",
                      color: "#0f172a",
                      fontFamily: "monospace",
                      fontSize: "0.9rem",
                    }}
                  >
                    {emp.email}
                  </p>
                  <p
                    style={{
                      margin: "0.5rem 0",
                      color: "#64748b",
                      fontSize: "0.9rem",
                    }}
                  >
                    <strong>Phone:</strong>
                  </p>
                  <p
                    style={{
                      margin: "0",
                      color: "#0f172a",
                      fontFamily: "monospace",
                      fontSize: "0.9rem",
                    }}
                  >
                    {emp.phone}
                  </p>
                </div>
              </div>
              <div
                style={{
                  padding: "1rem",
                  borderTop: "1px solid #e2e8f0",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.75rem",
                }}
              >
                <button
                  style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#f59e0b",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#d97706";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#f59e0b";
                  }}
                  onClick={() => handleEdit(emp)}
                >
                  Edit
                </button>
                <button
                  style={{
                    padding: "0.5rem 1rem",
                    backgroundColor: "#ef4444",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#dc2626";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#ef4444";
                  }}
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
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
            maxHeight: "90vh",
            overflowY: "auto",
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
              {editingId ? "Edit Employee" : "Add New Employee"}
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
                    boxSizing: "border-box",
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
                    boxSizing: "border-box",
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
                  Phone Number
                </label>
                <input
                  type="tel"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter phone number"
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
                  Position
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
                    boxSizing: "border-box",
                  }}
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  placeholder="e.g., Manager, Developer"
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
                  Photo (JPG/JPEG, max 300KB)
                </label>
                <input
                  type="file"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                    display: "block",
                  }}
                  name="photo"
                  accept=".jpg,.jpeg"
                  onChange={handleFileChange}
                />
                {photoPreview && (
                  <div style={{ marginTop: "1rem", textAlign: "center" }}>
                    <img
                      src={photoPreview}
                      alt="Preview"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "200px",
                        borderRadius: "6px",
                      }}
                    />
                    <p
                      style={{
                        color: "#64748b",
                        fontSize: "0.85rem",
                        marginTop: "0.5rem",
                      }}
                    >
                      Preview
                    </p>
                  </div>
                )}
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
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#2563eb";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#3b82f6";
                }}
              >
                {editingId ? "Update" : "Create"} Employee
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function EmployeesPage() {
  return (
    <ProtectedRoute>
      <EmployeesContent />
    </ProtectedRoute>
  );
}
