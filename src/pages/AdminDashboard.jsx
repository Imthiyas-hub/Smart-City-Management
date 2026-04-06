import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import complaintsData from "../data/complaintsData"; // load sample complaints
import Sidebar from "../components/Sidebar";

const AdminDashboard = () => {
  const navigate = useNavigate();

  

  // ✅ Get username from localStorage
  const username = localStorage.getItem("username");

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    // load complaints from localStorage (user-submitted) plus built-in samples
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    const normalizedStored = stored.map(c => ({
      ...c,
      id: Number(c.id),
      title: c.title || c.issue || "",
      description: c.description || (c.issue && c.location ? `${c.issue} at ${c.location}` : ""),
      date: c.date || "",
    }));

    const normalizedSamples = complaintsData.map(c => ({
      ...c,
      id: Number(c.id),
      title: c.title || c.issue || "",
      description: c.description || `${c.issue} at ${c.location}`,
      date: c.date || "",
      isSample: true,
    }));

    // keep stored items first so latest submissions appear at top
    setComplaints([...normalizedStored, ...normalizedSamples]);
  }, []);

  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;
  const pending = complaints.filter((c) => c.status === "Pending").length;
  const pendingCount = pending; // pass to sidebar

  // ✅ Logout function
  const handleLogout = () => {
    // save complaints before clearing
    const complaintsBefore = localStorage.getItem("complaints");
    localStorage.clear();
    // restore complaints so they persist across logins
    if (complaintsBefore) {
      localStorage.setItem("complaints", complaintsBefore);
    }
    navigate("/login");
  };

  // ✅ Register Complaint button
  const handleRegisterComplaint = () => {
    navigate("/complaint/new");
  };

  const handleDelete = (id) => {
    const updatedComplaints = complaints.filter(c => c.id !== id);
    setComplaints(updatedComplaints);
    // persist only non-sample complaints
    const toStore = updatedComplaints.filter(c => !c.isSample);
    localStorage.setItem("complaints", JSON.stringify(toStore));
  };

  return (
    <div style={{ display: "flex"}}>
      <Sidebar pendingCount={pendingCount} />

      <div className="admin-dashboard" style={{ flex: 1, padding: "40px", background: "#f9fafb" }}>
        {/* ===== HEADER ===== */}
        <div>
          <h1 style={{ color: "#1f2937", margin: "0 0 8px 0", fontSize: "32px", fontWeight: "700" }}>Admin Dashboard</h1>
          <p style={{ color: "#6b7280", margin: "0 0 30px 0", fontSize: "15px" }}>Manage and track urban infrastructure complaints</p>
        </div>

        {/* ===== REGISTER BUTTON ===== */}
        <button
          className="register-btn"
          onClick={handleRegisterComplaint}
          style={{ marginBottom: "30px" }}
        >
          Register Complaint
        </button>

        {/* ===== STATS CARDS ===== */}
        <div className="stats-grid">
          <div className="card total">
            <h3>{total}</h3>
            <p>Total Complaints</p>
          </div>

          <div className="card resolved">
            <h3>{resolved}</h3>
            <p>Resolved</p>
          </div>

          <div className="card pending">
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>
        </div>

        {/* ===== COMPLAINTS TITLE ===== */}
        <h2 style={{ color: "#1f2937", marginTop: "40px", marginBottom: "20px", fontSize: "22px", fontWeight: "600" }}>Registered Complaints</h2>

        {/* ===== COMPLAINTS LIST ===== */}
        <div className="complaint-queue">
          {complaints.map((c) => (
            <div className="complaint-card" key={c.id}>
              
              <div className="complaint-left">
                <h4>{c.title}</h4>
                <p><strong>Complaint ID:</strong> #{c.id}</p>
                <p><strong>Registered By:</strong> {c.username}</p>
                <p><strong>Location:</strong> {c.location}</p>
              </div>

              <div className="complaint-right">
                <span
                  className={`status-badge ${
                    c.status === "Resolved" ? "resolved" : "pending"
                  }`}
                >
                  {c.status}
                </span>
                
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


export default AdminDashboard;
