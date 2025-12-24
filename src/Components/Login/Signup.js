import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [role, setRole] = useState("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Build user object (you can replace this with an API call)
    const user = { name, email, role };

    // Example: store locally (replace with API signup)
    try {
      localStorage.setItem("careerconnect_user", JSON.stringify(user));
    } catch (err) {
      console.warn("Could not save to localStorage", err);
    }

    // Navigate to appropriate page based on role
    if (role === "student") {
      navigate("/SeekerDetails", { state: user });
    } else {
      navigate("/RecruiterSetup", { state: user });
    }
  };

  return (
    <>
      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <div className="signup-page">
        <div className="glow glow-left"></div>
        <div className="glow glow-right"></div>

        <div className="signup-card">
          {/* LEFT SECTION */}
          <div className="signup-left">
            <h1>CareerConnect</h1>
            <p>
              {role === "student"
                ? "Launch your career with confidence"
                : "Hire top talent faster than ever"}
            </p>

            <div className="role-toggle">
              <button
                className={role === "student" ? "active" : ""}
                onClick={() => setRole("student")}
                type="button"
              >
                Student
              </button>
              <button
                className={role === "recruiter" ? "active" : ""}
                onClick={() => setRole("recruiter")}
                type="button"
              >
                Recruiter
              </button>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="signup-right">
            <h2>Create Account</h2>
            <p className="subtitle">Access exclusive opportunities today</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <label>Full Name</label>
              </div>

              <div className="input-group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label>Email Address</label>
              </div>

              <div className="input-group">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <label>Password</label>
              </div>

              <button className="primary-btn" type="submit">
                Create Account
              </button>

              <div className="divider">OR</div>

              <button type="button" className="google-btn">
                <i className="fab fa-google"></i>
                Continue with Google
              </button>
            </form>

            <p className="login-text">
              Already have an account? <Link to="/">Sign in</Link>
            </p>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        * {
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          margin: 0;
        }

        .signup-page {
          min-height: 100vh;
          background: #071013;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .glow {
          position: absolute;
          width: 400px;
          height: 400px;
          background: rgba(227, 242, 253, 0.15);
          filter: blur(120px);
        }

        .glow-left {
          top: 10%;
          left: 5%;
        }

        .glow-right {
          bottom: 10%;
          right: 5%;
        }

        .signup-card {
          width: 900px;
          max-width: 95%;
          display: flex;
          border-radius: 22px;
          overflow: hidden;
          backdrop-filter: blur(20px);
          background: rgba(255,255,255,0.08);
          box-shadow: 0 30px 80px rgba(0,0,0,0.45);
          z-index: 10;
        }

        .signup-left {
          flex: 1;
          padding: 50px;
          color: #e3f2fd;
          background: linear-gradient(145deg, #071013, #0c1e24);
        }

        .signup-left h1 {
          font-size: 2.6rem;
          margin-bottom: 10px;
        }

        .signup-left p {
          font-size: 1.1rem;
          opacity: 0.9;
          margin-bottom: 40px;
        }

        .role-toggle {
          display: flex;
          gap: 10px;
        }

        .role-toggle button {
          flex: 1;
          padding: 12px;
          border-radius: 25px;
          border: 1px solid #e3f2fd;
          background: transparent;
          color: #e3f2fd;
          cursor: pointer;
          transition: 0.3s;
        }

        .role-toggle button.active {
          background: #e3f2fd;
          color: #071013;
          font-weight: 600;
        }

        .signup-right {
          flex: 1;
          background: rgba(255,255,255,0.95);
          padding: 50px;
        }

        .signup-right h2 {
          color: #071013;
          font-size: 2rem;
          margin-bottom: 5px;
        }

        .subtitle {
          color: #555;
          margin-bottom: 30px;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          position: relative;
        }

        .input-group input {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: 1px solid #ccc;
          outline: none;
          font-size: 1rem;
        }

        .input-group label {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #777;
          font-size: 0.9rem;
          pointer-events: none;
          transition: 0.3s;
        }

        .input-group input:focus + label,
        .input-group input:valid + label {
          top: -8px;
          font-size: 0.75rem;
          background: #fff;
          padding: 0 6px;
          color: #071013;
        }

        .primary-btn {
          padding: 14px;
          border-radius: 14px;
          border: none;
          background: #071013;
          color: #e3f2fd;
          font-size: 1rem;
          cursor: pointer;
          transition: 0.3s;
        }

        .primary-btn:hover {
          transform: translateY(-2px);
        }

        .divider {
          text-align: center;
          color: #777;
          font-size: 0.9rem;
        }

        .google-btn {
          padding: 14px;
          border-radius: 14px;
          border: 1px solid #ddd;
          background: #fff;
          cursor: pointer;
          font-weight: 500;
          display: flex;
          gap: 10px;
          justify-content: center;
          align-items: center;
        }

        .login-text {
          margin-top: 25px;
          text-align: center;
        }

        .login-text a {
          color: #071013;
          font-weight: 600;
          text-decoration: none;
        }

        @media (max-width: 768px) {
          .signup-card {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
};

export default Signup;
