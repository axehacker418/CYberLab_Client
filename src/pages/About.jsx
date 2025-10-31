import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "./logo.jpg"; // 🔹 CYberLAB logo (same folder)

function About() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex justify-content-center align-items-center py-5"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <div
        className="card shadow-lg border border-primary"
        style={{
          maxWidth: "900px",
          width: "100%",
          padding: "2rem",
          borderRadius: "15px",
          backgroundColor: "#ffffff",
        }}
      >
        <h2 className="text-center mb-5 fw-bold text-primary">
          About CYberLAB
        </h2>

        <div className="row align-items-center">
          {/* 🔹 Logo Section */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img
              src={logo}
              alt="CYberLAB Logo"
              className="img-fluid"
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
                borderRadius: "50%",
                border: "5px solid #0d6efd",
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              }}
            />
          </div>

          {/* 🔹 Description Section */}
          <div className="col-md-8">
            <h4 className="fw-bold mb-3 text-dark">Our Mission</h4>
            <p
              style={{
                textAlign: "justify",
                fontSize: "1.1rem",
                lineHeight: "1.6",
              }}
            >
              Welcome to <strong>CYberLAB</strong> — a cutting-edge virtual
              laboratory designed to empower students and professionals in the
              field of <strong>Linux Digital Forensics</strong>. Our goal is to
              create a secure, interactive platform for learning forensic
              investigation techniques, evidence analysis, and incident
              response in a realistic simulated environment.
            </p>

            <h5 className="fw-bold mt-4 text-dark">What We Offer</h5>
            <p
              style={{
                textAlign: "justify",
                fontSize: "1.1rem",
                lineHeight: "1.6",
              }}
            >
              CYberLAB offers a hands-on approach to mastering digital
              forensics. Users can perform Linux-based forensic experiments,
              analyze digital evidence, and learn investigation workflows
              through guided manuals. The platform integrates simulated case
              studies, automation tools, and visual feedback for enhanced
              understanding.  
              <br />
              Our system encourages critical thinking, analytical reasoning, and
              technical expertise — key skills for future cyber investigators.
            </p>

            <h5 className="fw-bold mt-4 text-dark">Our Vision</h5>
            <p
              style={{
                textAlign: "justify",
                fontSize: "1.1rem",
                lineHeight: "1.6",
              }}
            >
              We envision a world where cybersecurity education is accessible,
              interactive, and deeply practical. CYberLAB bridges the gap
              between theoretical knowledge and real-world forensic application
              by providing a safe sandbox for digital investigation training.
            </p>

            <div className="mt-4 text-center">
              <button
                className="btn btn-primary"
                onClick={() => navigate("/")}
                style={{ transition: "0.2s", padding: "0.5rem 2rem" }}
              >
                🏠 Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
