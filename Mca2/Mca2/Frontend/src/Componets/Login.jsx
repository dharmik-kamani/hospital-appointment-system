import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false);

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ================= REGISTER =================
  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Registration Successful! Please login.");
        setIsActive(false); // Switch back to login view
        // Clear Fields
        setName("");
        setEmail("");
        setPassword("");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  // ================= LOGIN =================
  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Login Successful");

        // Save Token & User Info
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.result));

        // Clear Fields
        setEmail("");
        setPassword("");

        // Redirect based on role
        const role = data.result.role;
        if (role === "admin") {
          navigate("/admin");
        } else if (role === "hospital") {
          navigate("/hospital");
        } else {
          navigate("/home");
        }
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="login-page-body">
      <style>{`
        .login-page-body {
            min-height: 100vh;
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            background: linear-gradient(135deg, #dbeafe, #e0e7ff);
            position: relative;
            font-family: 'Poppins', sans-serif;
        }

        .login-page-body * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        /* Animated Background Spans with Indigo tint */
        .login-page-body .background {
            position: absolute;
            width: 100%;
            height: 100%;
            overflow: hidden;
            top: 0;
            left: 0;
            z-index: 1;
        }

        .login-page-body .background span {
            position: absolute;
            display: block;
            width: 20px;
            height: 20px;
            background: rgba(99, 102, 241, 0.12);
            animation: animate-bubble 25s linear infinite;
            bottom: -150px;
            border-radius: 50%;
            backdrop-filter: blur(5px);
        }

        .login-page-body .background span:nth-child(1) {
            left: 10%;
            width: 80px;
            height: 80px;
            animation-duration: 18s;
        }

        .login-page-body .background span:nth-child(2) {
            left: 20%;
            width: 30px;
            height: 30px;
            animation-duration: 12s;
        }

        .login-page-body .background span:nth-child(3) {
            left: 35%;
            width: 100px;
            height: 100px;
            animation-duration: 25s;
        }

        .login-page-body .background span:nth-child(4) {
            left: 50%;
            width: 50px;
            height: 50px;
            animation-duration: 16s;
        }

        .login-page-body .background span:nth-child(5) {
            left: 70%;
            width: 120px;
            height: 120px;
            animation-duration: 22s;
        }

        .login-page-body .background span:nth-child(6) {
            left: 85%;
            width: 40px;
            height: 40px;
            animation-duration: 14s;
        }

        @keyframes animate-bubble {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            100% {
                transform: translateY(-1200px) rotate(720deg);
                opacity: 0;
            }
        }

        /* Light-Themed Main Container */
        .login-page-body .container-box {
            position: relative;
            width: 900px;
            height: 550px;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 25px;
            border: 1px solid rgba(255, 255, 255, 0.5);
            backdrop-filter: blur(25px);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
            overflow: hidden;
            z-index: 2;
        }

        /* Forms */
        .login-page-body .form-box {
            position: absolute;
            top: 0;
            width: 50%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            padding: 40px;
            transition: 0.8s ease-in-out;
        }

        .login-page-body .login {
            left: 0;
        }

        .login-page-body .register {
            left: 100%;
        }

        .login-page-body .container-box.active .login {
            left: -100%;
        }

        .login-page-body .container-box.active .register {
            left: 50%;
        }

        /* Form Headings */
        .login-page-body .form-box h2 {
            color: #1e293b;
            font-size: 35px;
            margin-bottom: 25px;
            font-weight: 700;
        }

        .login-page-body .input-box {
            width: 100%;
            margin: 12px 0;
        }

        /* Light Inputs with Borders */
        .login-page-body .input-box input {
            width: 100%;
            padding: 15px 20px;
            border: 1px solid #cbd5e1;
            outline: none;
            border-radius: 50px;
            background: rgba(255, 255, 255, 0.9);
            color: #1e293b;
            font-size: 15px;
            transition: 0.3s;
        }

        .login-page-body .input-box input:focus {
            background: #ffffff;
            border-color: #3b82f6;
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.15);
        }

        .login-page-body .input-box input::placeholder {
            color: #94a3b8;
        }

        /* Custom Action Button */
        .login-page-body button {
            margin-top: 20px;
            padding: 14px 40px;
            border: none;
            border-radius: 50px;
            background: linear-gradient(135deg, #3b82f6, #4f46e5);
            color: #fff;
            font-size: 16px;
            cursor: pointer;
            transition: 0.3s;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(79, 70, 229, 0.25);
        }

        .login-page-body button:hover {
            transform: scale(1.05);
            box-shadow: 0 6px 20px rgba(79, 70, 229, 0.35);
        }

        /* Blue/Indigo Gradient Side Panel */
        .login-page-body .overlay {
            position: absolute;
            top: 0;
            left: 50%;
            width: 50%;
            height: 100%;
            background: linear-gradient(135deg, #3b82f6, #4f46e5);
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            color: #fff;
            text-align: center;
            padding: 40px;
            transition: 0.8s ease-in-out;
            z-index: 10;
        }

        .login-page-body .overlay h1 {
            font-size: 40px;
            margin-bottom: 15px;
            font-weight: 700;
        }

        .login-page-body .overlay p {
            font-size: 15px;
            margin-bottom: 25px;
            line-height: 1.6;
        }

        .login-page-body .container-box.active .overlay {
            left: 0;
        }

        .login-page-body .switch-btn {
            background: #fff;
            color: #4f46e5;
            font-weight: bold;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }

        .login-page-body .switch-btn:hover {
            background: #f8fafc;
        }

        /* Responsive Layout */
        @media(max-width: 768px) {
            .login-page-body .container-box {
                width: 95%;
                height: 700px;
            }

            .login-page-body .form-box {
                width: 100%;
                height: 50%;
            }

            .login-page-body .login {
                top: 0;
                left: 0;
            }

            .login-page-body .register {
                top: 100%;
                left: 0;
            }

            .login-page-body .container-box.active .login {
                top: -100%;
                left: 0;
            }

            .login-page-body .container-box.active .register {
                top: 50%;
                left: 0;
            }

            .login-page-body .overlay {
                width: 100%;
                height: 50%;
                top: 50%;
                left: 0;
            }

            .login-page-body .container-box.active .overlay {
                top: 0;
            }
        }
      `}</style>

      {/* Floating Animated Bubbles */}
      <div className="background">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Card Container */}
      <div className={`container-box ${isActive ? "active" : ""}`}>
        
        {/* Login Form View */}
        <form onSubmit={loginUser} className="form-box login">
          <h2>Login</h2>
          <div className="input-box">
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-box">
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit">Login</button>
        </form>

        {/* Register Form View */}
        <form onSubmit={registerUser} className="form-box register">
          <h2>Create Account</h2>
          <div className="input-box">
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="input-box">
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-box">
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit">Register</button>
        </form>

        {/* Sliding Panel Overlay */}
        <div className="overlay">
          <h1>{!isActive ? "Welcome Back!" : "New Here?"}</h1>
          <p>
            {!isActive
              ? "To keep connected with us, please login using your hospital or user account details."
              : "Register as a new patient and book appointment slots across top facilities in seconds."}
          </p>

          <button
            type="button"
            className="switch-btn"
            onClick={() => setIsActive(!isActive)}
          >
            {isActive ? "Login" : "Register"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Login;