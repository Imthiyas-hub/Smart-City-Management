import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    const localFallback = () => {
      const storedEmail = localStorage.getItem("userEmail");
      if (storedEmail && storedEmail === email) {
        localStorage.setItem("role", "user");
        if (rememberMe) {
          localStorage.setItem("rememberEmail", email);
        }
        navigate("/admindashboard");
      } else {
        setError("Login failed. Please check your credentials.");
      }
    };

    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorMessage = (await res.json()).message || res.statusText;
        throw new Error(errorMessage);
      }

      const data = await res.json();

      // On success, store user info / token as needed.
      localStorage.setItem("role", data.role || "user");
      localStorage.setItem("userEmail", email);
      if (rememberMe) {
        localStorage.setItem("rememberEmail", email);
      }

      navigate("/admindashboard");
    } catch (err) {
      console.warn("Login failed, falling back to local login:", err);
      localFallback();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          {/* Portal Switcher */}
          <div className="portal-switcher">
            <Link to="/login" className="portal-tab active">
              
              User
            </Link>
            <Link to="/admin-login" className="portal-tab">
              
              Admin
            </Link>
          </div>

          {/* Header */}
          <div className="auth-header">
            
            <h1>Welcome Back</h1>
            <p>Login to your SmartCity account</p>
          </div>

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          {/* Form */}
          <form onSubmit={handleLogin} className="auth-form">
            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">or</div>

          {/* Secondary Options */}
          <div className="secondary-options">
            <button className="secondary-btn" disabled={isLoading}>Continue with Google</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;