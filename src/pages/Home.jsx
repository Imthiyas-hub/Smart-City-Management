import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";


const Home = () => {
  const navigate = useNavigate();
  const featuresRef = useRef(null);

  const scrollToFeatures = () => {
    featuresRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      <div className="home-container">

        {/* Badge */}
        <div className="badge">
          🏢 Smart City Management
        </div>

        {/* Main Heading */}
        <h1 className="main-heading">
          Building a Better <br />
          <span className="green">Urban Future</span> Together
        </h1>

        {/* Subtitle */}
        <p className="subtitle">
          Empowering citizens to report issues, track resolutions, and
          contribute to a smarter, more efficient city infrastructure.
        </p>

        {/* Buttons */}
        <div className="btn-group">
          <button
            className="primary-btn"
            onClick={() => navigate("/signup")}
          >
            Get Started +
          </button>

          <button
            className="secondary-btn"
            onClick={scrollToFeatures}
          >
            Learn More
          </button>
        </div>

        {/* Feature Cards */}
        <div className="features" ref={featuresRef}>

          <div className="feature-card">
            <div className="icon">⏱</div>
            <h3>Real-time Tracking</h3>
            <p>
              Monitor your complaints from registration to resolution in real-time.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon">📍</div>
            <h3>Location Aware</h3>
            <p>
              Automatically tag issues with precise GPS coordinates for faster response.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon">🛡</div>
            <h3>Accountable Governance</h3>
            <p>
              Transparent complaint management with real-time status updates.
            </p>
          </div>

        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-left">
            🏢 SmartCity<span className="green">Connect</span>
          </div>

          <div className="footer-right">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact Support</span>
          </div>
        </footer>

      </div>
    </>
  );
};

export default Home;