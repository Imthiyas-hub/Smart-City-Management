import { 
  FaThLarge, 
  FaFlag, 
  FaPlus, 
  FaUserCircle, 
  FaSignOutAlt, 
  FaWhatsapp, 
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaFacebook
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ pendingCount }) => {
  const navigate = useNavigate();

  // Get user info from localStorage
  const username = localStorage.getItem("username") || localStorage.getItem("userEmail") || "Guest User";
  const userEmail = localStorage.getItem("userEmail") || "Not provided";

  const logout = () => {
    // save complaints before clearing
    const complaintsBefore = localStorage.getItem("complaints");
    localStorage.clear();
    // restore complaints so they persist across logins
    if (complaintsBefore) {
      localStorage.setItem("complaints", complaintsBefore);
    }
    navigate("/login");
  };

  return (
    <div className="sidebar">
      
      {/* Logo Section */}
      <div className="logo-section">
        <div className="logo-box">🏙</div>
        <div>
          <h2>SmartCity</h2>
          <p>MANAGEMENT SYSTEM</p>
        </div>
      </div>

      {/* Status */}
      <div className="status-section">
        <span className="live-badge">● System Live</span>
        <span className="pending-badge">
          {pendingCount} Pending
        </span>
      </div>

      {/* Menu */}
      <div className="menu">
        <p className="menu-title">OVERVIEW</p>
        <div className="menu-item" onClick={() => navigate("/adashboard")}>
          <FaThLarge /> Dashboard
        </div>

        <p className="menu-title">COMPLAINTS</p>

        <div className="menu-item" onClick={() => navigate("/admin/complaints")}>
          <FaFlag /> All Complaints
          {pendingCount > 0 && (
            <span className="notification">{pendingCount}</span>
          )}
        </div>

        <div className="menu-item" onClick={() => navigate("/complaint/new")}>
          <FaPlus /> File Complaint
          <span className="new-badge">New</span>
        </div>

        <p className="menu-title">ACCOUNT</p>

        <div className="menu-item profile-section">
          <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
            <FaUserCircle style={{ fontSize: "20px" }} />
            <div style={{ flex: 1 }}>
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", color: "#047857" }}>{username}</p>
              <p style={{ margin: "0", fontSize: "11px", color: "#6b7280", overflow: "hidden", textOverflow: "ellipsis" }}>{userEmail}</p>
            </div>
          </div>
        </div>

        <p className="menu-title">SYSTEM</p>

        <div className="menu-item logout" onClick={logout}>
          <FaSignOutAlt /> Sign Out
        </div>
      </div>

      {/* Social Icons */}
      <div className="social-icons">
        <a
          href="https://wa.me/918610444495"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp />
        </a>

        <a
          href="https://www.linkedin.com/in/kithir-imthiyas/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://www.instagram.com/kithirimthiyas/"
          target="_blank" 
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>
        <a
          href="https://twitter.com/kithirimthiyas"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTwitter />
        </a>
        <a
          href="https://www.facebook.com/kithirimthiyas"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook />
        </a>
      </div>
    </div>
  );
}
      

export default Sidebar;