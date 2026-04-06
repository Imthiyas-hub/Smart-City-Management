import React from "react";

const ComplaintCard = ({ complaint, updateStatus, deleteComplaint }) => {
  return (
    <div className="complaint-card">

      <div className="complaint-header">
        <span className="id">#{complaint.id}</span>
        <span className={`badge ${complaint.status.toLowerCase().replace(" ", "")}`}>
          {complaint.status}
        </span>
      </div>

      <h3>{complaint.title}</h3>
      <p>{complaint.description}</p>

      <div className="meta">
        <span>📅 {complaint.date}</span>
        <span>👤 {complaint.user}</span>
      </div>

      <div className="actions">
        <select
          value={complaint.status}
          onChange={(e) => updateStatus(complaint.id, e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <button
          className="delete-btn"
          onClick={() => deleteComplaint(complaint.id)}
          aria-label="Delete complaint"
          title="Delete complaint"
        >
          <span role="img" aria-hidden="true">🗑️</span>
        </button>
      </div>

    </div>
  );
};

export default ComplaintCard;