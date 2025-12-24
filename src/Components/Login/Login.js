import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [activeTab, setActiveTab] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const motivationalContent = {
    student: {
      title: "Unlock Your Career Potential",
      subtitle: "Join thousands who transformed their careers with CareerConnect",
    },
    recruiter: {
      title: "Discover Exceptional Talent",
      subtitle: "Build your dream team with top candidates",
    },
  };

  const currentContent = motivationalContent[activeTab];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <>
      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <div className="login-page">
        <div className="glow left"></div>
        <div className="glow right"></div>

        <div className="login-card">
          {/* LEFT INFO */}
          <div className="login-left">
            <h1>CareerConnect</h1>
            <h2>{currentContent.title}</h2>
            <p>{currentContent.subtitle}</p>

            <div className="tab-switch">
              <button
                className={activeTab === "student" ? "active" : ""}
                onClick={() => setActiveTab("student")}
              >
                Student
              </button>
              <button
                className={activeTab === "recruiter" ? "active" : ""}
                onClick={() => setActiveTab("recruiter")}
              >
                Recruiter
              </button>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="login-right">
            <h3>Login to your account</h3>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label>Email Address</label>
              </div>

              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label>Password</label>
                <i
                  className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                  onClick={() => setShowPassword(!showPassword)}
                ></i>
              </div>

              <div className="row">
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                  />
                  Remember me
                </label>
                <a href="#">Forgot password?</a>
              </div>

              <button className="primary-btn" disabled={isLoading}>
                {isLoading ? "Authenticating..." : "Login"}
              </button>

              <div className="divider">OR</div>

              <button type="button" className="social google">
                <i className="fab fa-google"></i> Continue with Google
              </button>

              <button type="button" className="social linkedin">
                <i className="fab fa-linkedin"></i> Continue with LinkedIn
              </button>
            </form>

            <p className="signup-text">
              New to CareerConnect?{" "}
              <Link to="/signup">Create an account</Link>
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

        .login-page {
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
          background: rgba(227,242,253,0.15);
          filter: blur(120px);
        }

        .glow.left { top: 10%; left: 5%; }
        .glow.right { bottom: 10%; right: 5%; }

        .login-card {
          width: 900px;
          max-width: 95%;
          display: flex;
          border-radius: 22px;
          overflow: hidden;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(20px);
          box-shadow: 0 30px 80px rgba(0,0,0,0.45);
          z-index: 10;
        }

        .login-left {
          flex: 1;
          padding: 50px;
          color: #e3f2fd;
          background: linear-gradient(145deg, #071013, #0c1e24);
        }

        .login-left h1 {
          font-size: 2.4rem;
          margin-bottom: 15px;
        }

        .login-left h2 {
          font-size: 1.4rem;
          margin-bottom: 10px;
        }

        .login-left p {
          opacity: 0.9;
          margin-bottom: 40px;
        }

        .tab-switch {
          display: flex;
          gap: 10px;
        }

        .tab-switch button {
          flex: 1;
          padding: 12px;
          border-radius: 25px;
          border: 1px solid #e3f2fd;
          background: transparent;
          color: #e3f2fd;
          cursor: pointer;
        }

        .tab-switch button.active {
          background: #e3f2fd;
          color: #071013;
          font-weight: 600;
        }

        .login-right {
          flex: 1;
          background: rgba(255,255,255,0.95);
          padding: 50px;
        }

        .login-right h3 {
          font-size: 1.8rem;
          margin-bottom: 30px;
          color: #071013;
        }

        .input-group {
          position: relative;
          margin-bottom: 20px;
        }

        .input-group input {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: 1px solid #ccc;
          outline: none;
        }

        .input-group label {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #777;
          transition: 0.3s;
          pointer-events: none;
        }

        .input-group input:focus + label,
        .input-group input:valid + label {
          top: -8px;
          font-size: 0.75rem;
          background: #fff;
          padding: 0 6px;
          color: #071013;
        }

        .input-group i {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #777;
        }

        .row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.9rem;
          margin-bottom: 25px;
        }

        .primary-btn {
          width: 100%;
          padding: 14px;
          border-radius: 14px;
          border: none;
          background: #071013;
          color: #e3f2fd;
          cursor: pointer;
          margin-bottom: 20px;
        }

        .divider {
          text-align: center;
          color: #777;
          margin-bottom: 20px;
        }

        .social {
          width: 100%;
          padding: 14px;
          border-radius: 14px;
          border: 1px solid #ddd;
          background: #fff;
          margin-bottom: 12px;
          cursor: pointer;
        }

        .signup-text {
          text-align: center;
          margin-top: 20px;
        }

        .signup-text a {
          font-weight: 600;
          color: #071013;
          text-decoration: none;
        }

        @media (max-width: 768px) {
          .login-card {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
};

export default Login;
