import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({ N: "", P: "", K: "", ph: "", city: "" });
  const [prediction, setPrediction] = useState(null);
  const [weather, setWeather] = useState(null);
  const [showFeature, setShowFeature] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", formData, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.error) {
        setPrediction(`❌ ${res.data.error}`);
        return;
      }

      setPrediction(res.data.prediction);
      setWeather(res.data.weather);
    } catch (err) {
      setPrediction(`❌ Backend error: ${err.message}`);
    }
  };

  return (
    <div className="landing-page">

      {/* Header */}
      <header className="header">
        <h1 className="project-name">Smart Crop Advisory System</h1>
        <a href="/register" className="signin-btn">Sign In</a>
      </header>

      {/* Description */}
      <section className="description">
        <h2>Description:</h2>
        <p className="project-description">
          The Smart Crop Advisory System is a data-driven platform designed to empower farmers
          with precise crop recommendations using real-time soil and weather data.
        </p>
        <button className="bot">
          <span className="bot-text">bot</span>
        </button>
      </section>

      {/* Steps */}
      <h2><pre>    Steps:</pre></h2>

      <div className="step-grid">
        <div className="step-card">
          <img src="soil.png" height="420px" alt="Soil Analysis" />
          <h3>🌱 Soil Analysis</h3>
          <p>Analyzes soil health and nutrients to understand crop compatibility.</p>
        </div>

        <div className="step-card">
          <img src="weather.png" alt="Weather Sync" />
          <h3>📡 Weather Sync</h3>
          <p>Fetches real-time weather data to align recommendations with climate.</p>
        </div>

        <div className="step-card">
          <img src="output.png" alt="Advisory Output" />
          <h3>📋 Advisory Output</h3>
          <p>Delivers tailored crop advice based on soil, weather, and market trends.</p>
        </div>
      </div>

      {/* ✅ FEATURE SECTION WITH YOUR REACT FORM */}
      <section className="features">
        <h2>Features:</h2>

        <button className="feature-btn" onClick={() => setShowFeature(!showFeature)}>
          Generate Advisory
        </button>

        <button className="feature-btn">Soil Upload</button>
        <button className="feature-btn">Check Crop Prices</button>
        <button className="feature-btn">View Weather Pattern</button>

        {/* ✅ React Form appears here */}
        {showFeature && (
          <div className="feature-form">
            <h3>🌾 Crop Advisory Tool</h3>

            <form className="form" onSubmit={handleSubmit}>
              <input type="number" name="N" placeholder="Nitrogen (N)" onChange={handleChange} required />
              <input type="number" name="P" placeholder="Phosphorus (P)" onChange={handleChange} required />
              <input type="number" name="K" placeholder="Potassium (K)" onChange={handleChange} required />
              <input type="number" step="any" name="ph" placeholder="Soil pH" onChange={handleChange} required />
              <input type="text" name="city" placeholder="City (e.g., Indore)" onChange={handleChange} required />
              <button type="submit">Predict Crop</button>
            </form>

            {prediction && (
              <div className="results">
                <h3>Recommended Crop: {prediction}</h3>
              </div>
            )}

            {weather && (
              <div className="results">
                <h4>🌤 Weather in {formData.city}</h4>
                <p>Temperature: {weather.temperature} °C</p>
                <p>Humidity: {weather.humidity} %</p>
                <p>Rainfall (last 1h): {weather.rainfall} mm</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Footer Navbar */}
      <footer className="navbar">
        <div className="nav-left">
          <h1 className="brand-title">Smart Crop Advisory</h1>
        </div>
        <div className="nav-right">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="/login">Login</a>
        </div>
      </footer>

    </div>
  );
}

export default App;
