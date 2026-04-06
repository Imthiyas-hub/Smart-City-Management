import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // 🔐 Admin demo credentials
      if (username === "admin" && password === "admin123") {
        localStorage.setItem("role", "admin");
        localStorage.setItem("adminUser", username);
        if (rememberMe) {
          localStorage.setItem("rememberAdmin", username);
        }
        navigate("/adashboard");
      } else {
        setError("Invalid username or password");
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          {/* Portal Switcher */}
          <div className="portal-switcher">
            <Link to="/signup" className="portal-tab">
             
              User
            </Link>
            <Link to="/admin-login" className="portal-tab active">
              
              Admin
            </Link>
          </div>

          {/* Header */}
          <div className="auth-header">
           
            <h1>Admin Portal</h1>
            <p>Secure access for administrators</p>
          </div>

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          {/* Form */}
          <form onSubmit={handleLogin} className="auth-form">
            {/* Username Field */}
            <div className="form-group">
              <label htmlFor="username">Admin Username</label>
              <div className="input-wrapper">
                
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isLoading}
                />
                <span>Remember me</span>
              </label>
              <Link to="#" className="forgot-link">Forgot Password?</Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="auth-btn primary"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login as Admin"}
            </button>
          </form>

        </div>

        {/* Demo Credentials Info */}
        <div className="demo-info">
          <h4>📋 Demo Credentials</h4>
          <p><strong>Username:</strong> admin</p>
          <p><strong>Password:</strong> admin123</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
