import { useNavigate } from "react-router-dom";

const ComplaintSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <div className="success-card">
        <h2>✅ Complaint Registered Successfully</h2>
        <p>Your complaint has been submitted and is under review.</p>

        <button
          className="success-btn"
          onClick={() => navigate("/admindashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ComplaintSuccess;
