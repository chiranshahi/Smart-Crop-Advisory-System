from flask import Flask, render_template, request
import joblib
import pandas as pd
import requests

# Load trained model
MODEL_PATH = "crop_predictor_model.joblib"
model = joblib.load(MODEL_PATH)

# Weather API setup (sign up at https://openweathermap.org/api)
API_KEY = "aab73355633941ef7730e57338c9bafe"
WEATHER_URL = "http://api.openweathermap.org/data/2.5/weather"

app = Flask(__name__)

def get_weather(city):
    """Fetch temperature, humidity, rainfall from OpenWeatherMap"""
    params = {"q": city, "appid": API_KEY, "units": "metric"}
    response = requests.get(WEATHER_URL, params=params)
    data = response.json()

    if response.status_code != 200 or "main" not in data:
        return None

    temp = data["main"]["temp"]
    humidity = data["main"]["humidity"]

    # Rainfall may not always be present
    rainfall = data.get("rain", {}).get("1h", 0.0)

    return temp, humidity, rainfall

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    N = float(data["N"])
    P = float(data["P"])
    K = float(data["K"])
    ph = float(data["ph"])
    city = data["city"]

    weather = get_weather(city)
    if not weather:
        return {"prediction": "Weather data not available"}

    temp, humidity, rainfall = weather
    input_data = pd.DataFrame([[N, P, K, temp, humidity, ph, rainfall]],
                              columns=["N", "P", "K", "temperature", "humidity", "ph", "rainfall"])
    prediction = model.predict(input_data)[0]
    return {"prediction": prediction}
if __name__ == "__main__":
    app.run(debug=True)
