import React, { useState, useMemo } from "react";
import ComplaintCard from "../components/ComplaintCard";
import complaintsData from "../data/complaintsData"; // load registered complaints



const Adashboard = () => {

  // start with complaints from localStorage (user‑submitted) plus any built-in samples
  const [complaints, setComplaints] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    const normalizedStored = stored.map(c => ({
      ...c,
      id: Number(c.id), // ensure ID is always a number
      title: c.title || c.issue || "",
      description:
        c.description || (c.issue && c.location ? `${c.issue} at ${c.location}` : ""),
      date: c.date || "",
    }));

    const normalizedSamples = complaintsData.map(c => ({
      ...c,
      id: Number(c.id), // ensure ID is always a number
      title: c.title || c.issue || "",
      description: c.description || `${c.issue} at ${c.location}`,
      date: c.date || "",
      isSample: true, // marker so we don't persist these
    }));

    // keep stored items first so latest submissions appear at top
    return [...normalizedStored, ...normalizedSamples];
  });

  const [search, setSearch] = useState("");

  // 🔹 Status Count
  const stats = useMemo(() => {
    return {
      total: complaints.length,
      pending: complaints.filter(c => c.status === "Pending").length,
      progress: complaints.filter(c => c.status === "In Progress").length,
      resolved: complaints.filter(c => c.status === "Resolved").length,
    };
  }, [complaints]);

  // 🔹 Change Status
  const updateStatus = (id, newStatus) => {
    setComplaints(prev =>
      prev.map(c =>
        c.id === id ? { ...c, status: newStatus } : c
      )
    );
  };

  // 🔹 Delete Complaint
  const deleteComplaint = (id) => {
    setComplaints(prev => prev.filter(c => c.id !== id));
  };

  // sync state back to localStorage whenever complaints change
  React.useEffect(() => {
    // persist only non-sample complaints (those submitted via form)
    const toStore = complaints.filter(c => !c.isSample);
    localStorage.setItem("complaints", JSON.stringify(toStore));
  }, [complaints]);

  // 🔹 Search Filter
  const filteredComplaints = complaints.filter(c =>
    c.id.toString().includes(search) ||
    (c.user && c.user.toLowerCase().includes(search.toLowerCase())) ||
    (c.issue && c.issue.toLowerCase().includes(search.toLowerCase())) ||
    (c.location && c.location.toLowerCase().includes(search.toLowerCase())) ||
    (c.title && c.title.toLowerCase().includes(search.toLowerCase())) ||
    (c.description && c.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="admin-container">

      <h1>Admin Control Center</h1>
      <p className="subtitle">
        Manage and track urban infrastructure complaints.
      </p>

      {/* 🔹 Stats Cards */}
      <div className="stats-grid">
        <div className="card total">
          <h3>{stats.total}</h3>
          <p>Total Complaints</p>
        </div>

        <div className="card pending">
          <h3>{stats.pending}</h3>
          <p>Pending</p>
        </div>

        <div className="card progress">
          <h3>{stats.progress}</h3>
          <p>In Progress</p>
        </div>

        <div className="card resolved">
          <h3>{stats.resolved}</h3>
          <p>Resolved</p>
        </div>
      </div>

      {/* 🔹 Search & All Complaints */}
      <div className="top-bar">
        <input
          type="text"
          placeholder="Search by Complaint ID or Username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="all-btn">
          All Complaints
        </button>
      </div>

      {/* 🔹 Complaints List */}
      <div className="complaints-list">
        {filteredComplaints.map(complaint => (
          <ComplaintCard
            key={complaint.id}
            complaint={complaint}
            updateStatus={updateStatus}
            deleteComplaint={deleteComplaint}
          />
        ))}
      </div>

    </div>
  );
};

export default Adashboard;