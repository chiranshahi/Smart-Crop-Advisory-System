import React from "react";

function Register() {
  return (
    <>
      <style>
        {`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }

        body {
          background: linear-gradient(135deg, #4caf50, #2e8b57);
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .register-container {
          background-color: #fff;
          width: 380px;
          padding: 40px 30px;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
          text-align: center;
        }

        .register-container h2 {
          margin-bottom: 20px;
          color: #333;
        }

        .input-group {
          text-align: left;
          margin-bottom: 18px;
        }

        .input-group label {
          display: block;
          font-size: 14px;
          margin-bottom: 6px;
          color: #444;
        }

        .input-group input {
          width: 100%;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 15px;
          transition: 0.3s;
        }

        .input-group input:focus {
          border-color: #4caf50;
          outline: none;
          box-shadow: 0 0 4px rgba(76, 175, 80, 0.5);
        }

        .register-btn {
          background-color: #4caf50;
          color: white;
          border: none;
          width: 100%;
          padding: 10px;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
          margin-top: 10px;
        }

        .register-btn:hover {
          background-color: #45a049;
        }

        .links {
          margin-top: 20px;
          font-size: 14px;
        }

        .links a {
          color: #4caf50;
          text-decoration: none;
          font-weight: 500;
        }

        .links a:hover {
          text-decoration: underline;
        }
      `}
      </style>

      <div className="register-container">
        <h2>Create Account</h2>

        <form action="#" method="post">
          <div className="input-group">
            <label htmlFor="fullname">Full Name</label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="confirm">Confirm Password</label>
            <input
              type="password"
              id="confirm"
              name="confirm"
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="register-btn">
            Sign Up
          </button>
        </form>

        <div className="links">
          <p>
            Already have an account?{" "}
            <a href="/login">Login Here</a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;
