# Student Performance Prediction System 🎓📊

An interactive Machine Learning web application built with **React 18**, **Python Flask REST API**, **Pandas**, **Scikit-Learn**, and **Chart.js**.

## 🌟 Features
- **React SPA UI**: Built with React 18 components, interactive tab navigation, and scenario presets.
- **Score Prediction**: Predict final academic scores based on study habits, attendance, sleep, tutoring, and extra-curricular activities.
- **Risk Assessment**: Categorize student performance risk level (Low, Moderate, High) with actionable recommendations.
- **Analytics Dashboard**: Interactive statistical charts and feature importance weight visualizations powered by Chart.js.
- **Responsive UI**: Glassmorphic dark mode design system optimized for desktop and mobile.

## 📁 Project Structure
```
student-performance-prediction/
├── app.py                 # Flask server & REST API endpoints
├── train_model.py         # ML model training script
├── model.pkl              # Trained ML model artifact
├── scaler.pkl             # Feature scaler artifact
├── dataset/
│   └── student_data.csv   # Student dataset
├── static/                # Custom CSS and styling assets
├── templates/
│   └── index.html         # React 18 SPA application
└── README.md
```

## ⚡ Quick Start

### 1. Prerequisites
Ensure Python 3.8+ is installed on your system.

### 2. Install Dependencies
```bash
pip install flask flask-cors pandas numpy joblib scikit-learn
```

### 3. (Optional) Train Model
To re-train the Machine Learning model:
```bash
python train_model.py
```

### 4. Run Application
Start the Flask web server:
```bash
python app.py
```

Open your browser and visit: `http://127.0.0.1:5000`

## 🚀 Technologies Used
- **Frontend**: React 18, HTML5, CSS3 Glassmorphic Design, Chart.js
- **Backend**: Python, Flask, Flask-CORS
- **Machine Learning**: Scikit-Learn (Random Forest Regressor), Pandas, NumPy, Joblib

