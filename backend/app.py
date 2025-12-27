from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import requests

app = Flask(__name__)
CORS(app)

MODEL_PATH = "crop_predictor_model.joblib"
model = joblib.load(MODEL_PATH)

# Separate API keys
WEATHER_API_KEY = "aab73355633941ef7730e57338c9bafe"
AGMARKNET_API_KEY = "579b464db66ec23bdd000001cffc92281d2447d6408de581653557a2"

WEATHER_URL = "http://api.openweathermap.org/data/2.5/weather"
AGMARKNET_URL = "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070"

def get_weather(city):
    params = {"q": f"{city},IN", "appid": WEATHER_API_KEY, "units": "metric"}
    response = requests.get(WEATHER_URL, params=params)
    if response.status_code != 200:
        return None
    data = response.json()
    temp = data["main"]["temp"]
    humidity = data["main"]["humidity"]
    rainfall = data.get("rain", {}).get("1h", 0.0)
    return temp, humidity, rainfall

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    try:
        N = float(data["N"])
        P = float(data["P"])
        K = float(data["K"])
        ph = float(data["ph"])
        city = data["city"]

        weather = get_weather(city)
        if not weather:
            return jsonify({"error": "Weather data not available"}), 400

        temp, humidity, rainfall = weather
        input_data = pd.DataFrame([[N, P, K, temp, humidity, ph, rainfall]],
                                  columns=["N", "P", "K", "temperature", "humidity", "ph", "rainfall"])
        prediction = model.predict(input_data)[0]
        return jsonify({
            "prediction": prediction,
            "weather": {"temperature": temp, "humidity": humidity, "rainfall": rainfall}
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/prices/<crop>", methods=["GET"])
def get_prices(crop):
    params = {
        "api-key": AGMARKNET_API_KEY,
        "format": "json",
        "limit": 5,
        "filters[commodity]": crop.capitalize()
    }
    response = requests.get(AGMARKNET_URL, params=params)
    if response.status_code != 200:
        return jsonify({"error": "Could not fetch prices"}), 400

    data = response.json()
    records = data.get("records", [])
    prices = [
        {
            "market": r["market"],
            "state": r["state"],
            "modal_price": r["modal_price"],
            "min_price": r["min_price"],
            "max_price": r["max_price"],
            "arrival": r["arrival"]
        }
        for r in records
    ]
    return jsonify({"commodity": crop, "prices": prices})

if __name__ == "__main__":
    app.run(port=5000, debug=True)