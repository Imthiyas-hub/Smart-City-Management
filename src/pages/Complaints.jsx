import { useState } from "react";
import complaintsData from "../data/complaintsData";

function Complaints() {
  const [complaints, setComplaints] = useState(() => {
    // load complaints from localStorage (user-submitted) plus built-in samples
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    const normalizedStored = stored.map(c => ({
      ...c,
      id: Number(c.id),
      user: c.user || "Unknown",
      location: c.location || "-",
      issue: c.issue || c.title || "",
    }));

    const normalizedSamples = complaintsData.map(c => ({
      ...c,
      id: Number(c.id),
    }));

    return [...normalizedStored, ...normalizedSamples];
  });

  const updateStatus = (id, newStatus) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, status: newStatus } : c
    );
    setComplaints(updated);
    // persist to localStorage
    localStorage.setItem("complaints", JSON.stringify(updated));
  };

  return (
    <div className="complaints">
      <h2>Complaint Tracking</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Location</th>
            <th>Issue</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.user}</td>
              <td>{c.location}</td>
              <td>{c.issue}</td>
              <td>{c.status}</td>
              <td>
                <select
                  value={c.status}
                  onChange={(e) =>
                    updateStatus(c.id, e.target.value)
                  }
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Complaints;
