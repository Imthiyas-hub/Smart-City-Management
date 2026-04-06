import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterComplaint = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const complaintData = {
      title,
      description,
      location,
      image,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    try {
      const res = await fetch("http://localhost:8080/complaints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(complaintData),
      });

      if (!res.ok) {
        throw new Error(`Failed to submit complaint (status ${res.status})`);
      }
    } catch (err) {
      console.warn("Could not post complaint to backend, saving locally instead:", err);

      const existingComplaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

      const newComplaint = {
        id: Date.now(),
        ...complaintData,
      };

      localStorage.setItem(
        "complaints",
        JSON.stringify([newComplaint, ...existingComplaints])
      );
    }

    navigate("/complaint/success");
  };

  return (
    <div className="complaint-form-container">
      <h2>Raise a Complaint</h2>
      <p>Report an issue in your area</p>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <label>Complaint Title *</label>
        <input
          placeholder="e.g., Overflowing garbage bin at Main Street"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description *</label>
        <textarea
          placeholder="Describe the issue in detail..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label>Upload Image *</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))}
          required
        />

        <label>Location *</label>
        <input
          placeholder="Click to detect location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <div className="form-buttons">
          <button type="button" onClick={() => navigate("/admindashboard")}>
            Cancel
          </button>
          <button type="submit" className="submit-btn">\
            Submit Complaint
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterComplaint; 