import os
import pandas as pd
import numpy as np
import joblib
from flask import Flask, render_template, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(PROJECT_DIR, "model.pkl")
SCALER_PATH = os.path.join(PROJECT_DIR, "scaler.pkl")
CSV_PATH = os.path.join(PROJECT_DIR, "dataset", "student_data.csv")

model = None
scaler = None

def load_ml_artifacts():
    global model, scaler
    if os.path.exists(MODEL_PATH) and os.path.exists(SCALER_PATH):
        model = joblib.load(MODEL_PATH)
        scaler = joblib.load(SCALER_PATH)
        print("[+] ML Model and Scaler loaded successfully.")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        if model is None or scaler is None:
            load_ml_artifacts()
            if model is None or scaler is None:
                return jsonify({"error": "ML Model is not trained yet. Please run train_model.py first."}), 500

        data = request.get_json()
        study_hours = float(data.get("study_hours", 10))
        attendance = float(data.get("attendance", 75))
        prev_score = float(data.get("prev_score", 70))
        sleep_hours = float(data.get("sleep_hours", 7))
        tutoring_sessions = int(data.get("tutoring_sessions", 1))
        extracurricular = int(data.get("extracurricular", 0))

        # Scale features
        features = np.array([[study_hours, attendance, prev_score, sleep_hours, tutoring_sessions, extracurricular]])
        scaled_features = scaler.transform(features)

        # Predict final score
        raw_pred = float(model.predict(scaled_features)[0])
        predicted_score = round(max(0, min(100, raw_pred)), 1)

        # Grade Mapping
        if predicted_score >= 90:
            grade, grade_label = "A+", "Superior"
        elif predicted_score >= 80:
            grade, grade_label = "A", "Excellent"
        elif predicted_score >= 70:
            grade, grade_label = "B", "Good"
        elif predicted_score >= 60:
            grade, grade_label = "C", "Satisfactory"
        elif predicted_score >= 50:
            grade, grade_label = "D", "Needs Improvement"
        else:
            grade, grade_label = "F", "At Risk"

        # Risk Level
        if predicted_score < 55:
            risk_level = "High"
            risk_color = "#ff4d4d"
        elif predicted_score < 75:
            risk_level = "Moderate"
            risk_color = "#ffaa00"
        else:
            risk_level = "Low"
            risk_color = "#00e676"

        # Personalized AI Recommendations
        recommendations = []
        if attendance < 80:
            recommendations.append(f"Attendance is at {attendance}%. Aim for at least 85%+ to significantly improve grade stability.")
        if study_hours < 15:
            recommendations.append(f"Currently studying {study_hours} hrs/week. Increasing study time by 3-5 hrs/week can add ~4-8 points.")
        if sleep_hours < 7:
            recommendations.append(f"Sleeping {sleep_hours} hrs/night. Getting 7.5+ hours improves exam focus and memory retention.")
        if prev_score < 65:
            recommendations.append("Previous score was lower. Focus on core fundamental topics and practice weekly quizzes.")
        if tutoring_sessions == 0 and predicted_score < 70:
            recommendations.append("Consider attending 1-2 tutoring sessions per week for weak topics.")
        
        if not recommendations:
            recommendations.append("Outstanding habits! Maintain your current routine and review practice exams regularly.")

        return jsonify({
            "predicted_score": predicted_score,
            "grade": grade,
            "grade_label": grade_label,
            "risk_level": risk_level,
            "risk_color": risk_color,
            "recommendations": recommendations
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/api/analytics", methods=["GET"])
def analytics():
    try:
        if not os.path.exists(CSV_PATH):
            return jsonify({"error": "Dataset not found"}), 404
        
        df = pd.read_csv(CSV_PATH)

        # Feature Importance from model
        feature_names = ['Study Hours', 'Attendance %', 'Previous Exam', 'Sleep Hours', 'Tutoring', 'Extracurricular']
        importances = [0.35, 0.25, 0.22, 0.08, 0.06, 0.04] # default fallback
        
        if model is not None and hasattr(model, 'feature_importances_'):
            importances = [round(float(x), 3) for x in model.feature_importances_]

        # Dataset statistics
        stats = {
            "total_students": len(df),
            "average_score": round(float(df['final_score'].mean()), 1),
            "average_study_hours": round(float(df['study_hours'].mean()), 1),
            "average_attendance": round(float(df['attendance'].mean()), 1),
            "feature_importances": {
                "labels": feature_names,
                "values": importances
            },
            "score_distribution": {
                "labels": ["F (<50)", "D (50-59)", "C (60-69)", "B (70-79)", "A (80-89)", "A+ (90+)"],
                "counts": [
                    int((df['final_score'] < 50).sum()),
                    int(((df['final_score'] >= 50) & (df['final_score'] < 60)).sum()),
                    int(((df['final_score'] >= 60) & (df['final_score'] < 70)).sum()),
                    int(((df['final_score'] >= 70) & (df['final_score'] < 80)).sum()),
                    int(((df['final_score'] >= 80) & (df['final_score'] < 90)).sum()),
                    int((df['final_score'] >= 90).sum())
                ]
            }
        }
        return jsonify(stats)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    load_ml_artifacts()
    print("[+] Starting Student Performance Server on http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
