import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    ph: "",
    city: ""
  });

  const [prediction, setPrediction] = useState(null);
  const [weather, setWeather] = useState(null);
  const [prices, setPrices] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Call Flask backend for crop prediction
      const res = await axios.post("http://127.0.0.1:5000/predict", formData, {
                   headers: { "Content-Type": "application/json" }
       });
      setPrediction(res.data.prediction);

      // Fetch weather directly from OpenWeatherMap
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${formData.city}&appid=aab73355633941ef7730e57338c9bafe&units=metric`
      );
      setWeather({
        temp: weatherRes.data.main.temp,
        humidity: weatherRes.data.main.humidity,
        rainfall: weatherRes.data.rain ? weatherRes.data.rain["1h"] || 0 : 0
      });

      // Mock crop prices (replace with real API if available)
      const mockPrices = {
        rice: "₹2000/quintal",
        wheat: "₹1800/quintal",
        maize: "₹1700/quintal",
        coffee: "₹4500/quintal"
      };
      setPrices(mockPrices);
    } catch (err) {
      console.error(err);
      setPrediction("Error fetching prediction");
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">🌱 Crop Recommendation System</h1>
      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <div className="form-group mb-3">
          <label>Nitrogen (N)</label>
          <input type="number" name="N" className="form-control" onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Phosphorus (P)</label>
          <input type="number" name="P" className="form-control" onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Potassium (K)</label>
          <input type="number" name="K" className="form-control" onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>Soil pH</label>
          <input type="number" step="any" name="ph" className="form-control" onChange={handleChange} required />
        </div>
        <div className="form-group mb-3">
          <label>City</label>
          <input type="text" name="city" className="form-control" onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-success w-100">Predict Crop</button>
      </form>

      {prediction && (
        <div className="mt-4 card p-3 shadow">
          <h3>Recommended Crop: {prediction}</h3>
        </div>
      )}

      {weather && (
        <div className="mt-4 card p-3 shadow">
          <h4>🌤 Weather in {formData.city}</h4>
          <p>Temperature: {weather.temp} °C</p>
          <p>Humidity: {weather.humidity} %</p>
          <p>Rainfall (last 1h): {weather.rainfall} mm</p>
        </div>
      )}

      {prices && prediction && (
        <div className="mt-4 card p-3 shadow">
          <h4>💰 Market Price</h4>
          <p>{prediction}: {prices[prediction.toLowerCase()] || "Price not available"}</p>
        </div>
      )}
    </div>
  );
}

export default App;