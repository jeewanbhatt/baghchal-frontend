import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CustomAlert from "../Components/CustomAlert";

const Register = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setAlertMessage("Passwords do not match!");
      setShowAlert(true);
      return;
    }

    console.log("Username:", username);
    console.log("Email:", email);
    console.log("Password:", password);

    // Registration success
    setAlertMessage("Registered successfully! Please login.");
    setShowAlert(true);
  };

  const handleAlertClose = () => {
    setShowAlert(false);
    if (alertMessage.includes("successfully")) {
      navigate("/"); // redirect to Login
    }
  };

  // Animate gradient background
  useEffect(() => {
    let angle = 0;
    const interval = setInterval(() => {
      angle += 1;
      document.documentElement.style.setProperty("--bg-angle", `${angle}deg`);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="register-page">
      <div className="floating-particles">
        {[...Array(40)].map((_, i) => (
          <span key={i} className="particle"></span>
        ))}
      </div>

      <div className="register-card">
        <h1 className="register-title">Create Account</h1>
        <p className="register-subtitle">
          Join Bagh-Chal and start playing!
        </p>

        <form className="register-form" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit">Register</button>
        </form>

        <p className="register-footer">
          Already have an account?{" "}
          <span className="login-link" onClick={() => navigate("/")}>
            Login
          </span>
        </p>
      </div>

      {showAlert && (
        <CustomAlert message={alertMessage} onClose={handleAlertClose} />
      )}

      <style jsx>{`
        html, body, #root {
          height: 100%;
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .register-page {
          position: relative;
          width: 100%;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(var(--bg-angle, 45deg), #1f1c2c, #928dab);
          overflow: hidden;
        }

        .floating-particles .particle {
          position: absolute;
          width: 6px;
          height: 6px;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(255,255,255,0.5);
          animation: float 8s linear infinite;
        }

        .floating-particles .particle:nth-child(odd) {
          width: 4px;
          height: 4px;
          animation-duration: 6s;
        }

        @keyframes float {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(-800px); opacity: 0; }
        }

        .register-card {
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 50px 40px;
          max-width: 420px;
          width: 90%;
          text-align: center;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
          animation: fadeIn 0.8s forwards;
        }

        @keyframes fadeIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .register-title {
          font-size: 3rem;
          color: #fff;
          text-shadow: 0 0 15px #00f2fe, 0 0 25px #4facfe;
        }

        .register-subtitle {
          color: #f0f0f0;
          margin-bottom: 30px;
        }

        .register-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .register-form input {
          padding: 14px 18px;
          border-radius: 15px;
          border: none;
          outline: none;
          background: rgba(255,255,255,0.7);
        }

        .register-form input:focus {
          box-shadow: 0 0 15px rgba(0,200,255,0.6);
        }

        .register-form button {
          padding: 14px;
          border-radius: 15px;
          border: none;
          background: linear-gradient(135deg, #4facfe, #00f2fe);
          color: #fff;
          font-weight: bold;
          cursor: pointer;
        }

        .register-footer {
          margin-top: 20px;
          color: #fff;
        }

        .login-link {
          color: #00f2fe;
          font-weight: bold;
          cursor: pointer;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Register;
