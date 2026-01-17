import pickle
import numpy as np
from sklearn.linear_model import LinearRegression
import os

MODEL_FILE = "predictor/model.pkl"

# Train Model
def train_model():
    data = {'hours': [1, 2, 3, 4, 5, 6], 'cost': [1, 2, 3.2, 4.1, 5.3, 6.1]}
    X = np.array(data['hours']).reshape(-1, 1)
    y = np.array(data['cost'])

    model = LinearRegression()
    model.fit(X, y)

    with open(MODEL_FILE, "wb") as f:
        pickle.dump(model, f)

# Load Model
def predict_cost(hours):
    if not os.path.exists(MODEL_FILE):
        train_model()

    with open(MODEL_FILE, "rb") as f:
        model = pickle.load(f)

    return model.predict([[hours]])[0]
