import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib
import os
import numpy as np

# Define a constant for the model filename
MODEL_FILENAME = 'crop_predictor_model.joblib'

def train_crop_predictor(file_path: str, test_size: float = 0.2, random_state: int = 42) -> RandomForestClassifier:
    """
    Trains a Random Forest Classifier model on the crop recommendation data.

    :param file_path: Path to the CSV dataset (e.g., 'Crop_recommendation.csv').
    :param test_size: The proportion of the data to use for the test set (default is 20%).
    :param random_state: Seed for random operations to ensure reproducibility.
    :return: The trained RandomForestClassifier model.
    """
    print(f"--- Starting Model Training from file: {file_path} ---")

    # 1. Load Data
    try:
        data = pd.read_csv(file_path)
    except FileNotFoundError:
        print(f"Error: File not found at {file_path}")
        return None

    # 2. Define Features (X) and Target (y)
    features = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
    target = 'label'

    X = data[features]
    y = data[target]

    # 3. Split Data into Training and Testing Sets
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=test_size, stratify=y, random_state=random_state
    )

    print(f"Training on {len(X_train)} samples, testing on {len(X_test)} samples.")

    # 4. Initialize and Train the Model
    # A robust default configuration for Random Forest
    model = RandomForestClassifier(n_estimators=100, max_depth=10, min_samples_leaf=5, random_state=random_state, n_jobs=-1)
    model.fit(X_train, y_train)

    # 5. Evaluate the Model (Optional but recommended)
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\nModel Training Complete.")
    print(f"Validation Accuracy: {accuracy * 100:.2f}%")
    
    # 6. Save the model for future use in the backend
    joblib.dump(model, MODEL_FILENAME)
    print(f"Model saved successfully as '{MODEL_FILENAME}'")

    return model

def load_predictor_model(model_path: str = MODEL_FILENAME) -> RandomForestClassifier:
    """
    Loads the trained model from a file.

    :param model_path: Path to the saved model file.
    :return: The loaded RandomForestClassifier model.
    """
    try:
        model = joblib.load(model_path)
        print(f"Model loaded successfully from '{model_path}'")
        return model
    except FileNotFoundError:
        print(f"Error: Model file not found at {model_path}. Please train the model first.")
        return None

def predict_crop(model: RandomForestClassifier, N: float, P: float, K: float, temperature: float, humidity: float, ph: float, rainfall: float) -> str:
    """
    Predicts the recommended crop given a set of input features.

    :param model: The trained RandomForestClassifier model.
    :param N, P, K: Nitrogen, Phosphorus, Potassium content (kg/ha).
    :param temperature, humidity, ph, rainfall: Environmental conditions.
    :return: The predicted crop label (string).
    """
    if model is None:
        return "Model not loaded. Cannot make prediction."

    # Create a DataFrame for the single input (required by scikit-learn models)
    input_data = pd.DataFrame([[N, P, K, temperature, humidity, ph, rainfall]],
                              columns=['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall'])
    
    # Make the prediction
    prediction = model.predict(input_data)
    
    return prediction[0]

if __name__ == '__main__':
    # --- DEMONSTRATION OF MODEL USAGE ---

   
    print("\n" + "="*50 + "\n")

    # 2. Load the model (This is what your backend would do on startup)
    loaded_model = load_predictor_model()
    
    # 3. Use the prediction function (Simulating a backend API call)
    if loaded_model:
        # Example 1: Conditions favorable for Rice (high N, high rainfall, high humidity)
        print("--- Example 1: Prediction for Rice-like conditions ---")
        N_val, P_val, K_val = 90, 42, 43
        temp, humid, ph_val, rain = 20.8, 82.0, 6.5, 202.9
        
        predicted_crop = predict_crop(
            loaded_model, N_val, P_val, K_val, temp, humid, ph_val, rain
        )
        print(f"Input: N={N_val}, P={P_val}, K={K_val}, Temp={temp}, Humid={humid}, pH={ph_val}, Rain={rain}")
        print(f"Predicted Crop: **{predicted_crop.upper()}**")
        
        print("\n" + "-"*30 + "\n")
        
        # Example 2: Conditions favorable for Coffee (high P/K, mid temp, low humidity)
        print("--- Example 2: Prediction for Coffee-like conditions ---")
        N_val, P_val, K_val = 100, 30, 30
        temp, humid, ph_val, rain = 25.0, 50.0, 6.7, 130.0
        
        predicted_crop = predict_crop(
            loaded_model, N_val, P_val, K_val, temp, humid, ph_val, rain
        )
        print(f"Input: N={N_val}, P={P_val}, K={K_val}, Temp={temp}, Humid={humid}, pH={ph_val}, Rain={rain}")
        print(f"Predicted Crop: **{predicted_crop.upper()}**")

        print("--- Example 3: Prediction for given conditions ---")
        N_val, P_val, K_val = 63, 10, 10
        temp, humid, ph_val, rain = 30.0, 74.0, 7.7, 150.0
        
        predicted_crop = predict_crop(loaded_model, N_val, P_val, K_val, temp, humid, ph_val, rain)
        print(f"Input: N={N_val}, P={P_val}, K={K_val}, Temp={temp}, Humid={humid}, pH={ph_val}, Rain={rain}")
        print(f"Predicted Crop: **{predicted_crop.upper()}**")
