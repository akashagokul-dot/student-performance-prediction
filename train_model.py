import os
import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_squared_error, r2_score

# Step 1: Directory Setup
PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(PROJECT_DIR, "dataset")
os.makedirs(DATASET_DIR, exist_ok=True)

CSV_PATH = os.path.join(DATASET_DIR, "student_data.csv")
MODEL_PATH = os.path.join(PROJECT_DIR, "model.pkl")
SCALER_PATH = os.path.join(PROJECT_DIR, "scaler.pkl")

# Step 2: Generate Synthetic Dataset if not exists
def generate_dataset(num_samples=1200):
    np.random.seed(42)
    
    study_hours = np.random.uniform(2, 35, num_samples)  # hrs per week
    attendance = np.random.uniform(50, 100, num_samples)  # %
    prev_score = np.random.uniform(40, 98, num_samples)   # previous test score %
    sleep_hours = np.random.uniform(4, 10, num_samples)   # hrs per night
    tutoring_sessions = np.random.randint(0, 6, num_samples) # 0 to 5 sessions
    extracurricular = np.random.choice([0, 1], size=num_samples, p=[0.4, 0.6])
    
    # Realistic grade formula with natural variability
    base_score = (
        (study_hours * 1.35) +
        (attendance * 0.35) +
        (prev_score * 0.35) +
        (sleep_hours * 1.1) +
        (tutoring_sessions * 1.5) +
        (extracurricular * 2.0)
    )
    
    # Normalize base score to a 0-100 scale
    raw_final = (base_score / 105.0) * 100.0
    
    # Add random noise (+/- 3.5%)
    noise = np.random.normal(0, 3.5, num_samples)
    final_score = np.clip(raw_final + noise, 0, 100)

    df = pd.DataFrame({
        'study_hours': np.round(study_hours, 1),
        'attendance': np.round(attendance, 1),
        'prev_score': np.round(prev_score, 1),
        'sleep_hours': np.round(sleep_hours, 1),
        'tutoring_sessions': tutoring_sessions,
        'extracurricular': extracurricular,
        'final_score': np.round(final_score, 1)
    })
    
    df.to_csv(CSV_PATH, index=False)
    print(f"[+] Dataset saved successfully to: {CSV_PATH}")
    return df

# Step 3: Train Model
def train():
    if not os.path.exists(CSV_PATH):
        df = generate_dataset(1200)
    else:
        df = pd.read_csv(CSV_PATH)
    
    X = df[['study_hours', 'attendance', 'prev_score', 'sleep_hours', 'tutoring_sessions', 'extracurricular']]
    y = df['final_score']
    
    # Train test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Feature Scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Random Forest Model
    model = RandomForestRegressor(n_estimators=100, max_depth=10, random_state=42)
    model.fit(X_train_scaled, y_train)
    
    # Evaluation
    predictions = model.predict(X_test_scaled)
    r2 = r2_score(y_test, predictions)
    rmse = np.sqrt(mean_squared_error(y_test, predictions))
    
    print(f"[+] Model Training Completed!")
    print(f"    - R² Score: {r2:.4f}")
    print(f"    - RMSE: {rmse:.4f}")
    
    # Save Artifacts
    joblib.dump(model, MODEL_PATH)
    joblib.dump(scaler, SCALER_PATH)
    print(f"[+] Model saved to: {MODEL_PATH}")
    print(f"[+] Scaler saved to: {SCALER_PATH}")

if __name__ == "__main__":
    train()
