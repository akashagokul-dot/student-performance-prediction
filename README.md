# Student Performance Prediction System 🎓📊

An interactive Machine Learning web application built with **Flask**, **Pandas**, **Scikit-Learn**, and modern **HTML5/CSS3/JavaScript**.

## 🌟 Features
- **Score Prediction**: Predict final academic scores based on study habits, attendance, sleep, tutoring, and extra-curricular activities.
- **Risk Assessment**: Categorize student performance risk level (Low, Moderate, High) with actionable recommendations.
- **Analytics Dashboard**: Interactive statistical charts and feature importance visualizations powered by Chart.js.
- **Responsive UI**: Glassmorphic dark mode design optimized for desktop and mobile.

## 📁 Project Structure
```
student-performance-prediction/
├── app.py                 # Flask server and API endpoints
├── train_model.py         # ML model training script
├── model.pkl              # Trained ML model artifact
├── scaler.pkl             # Feature scaler artifact
├── dataset/
│   └── student_data.csv   # Student dataset
├── static/                # Custom CSS and JavaScript assets
├── templates/
│   └── index.html         # Web application UI
└── README.md
```

## ⚡ Quick Start

### 1. Prerequisites
Ensure Python 3.8+ is installed on your system.

### 2. Install Dependencies
```bash
pip install flask pandas numpy joblib scikit-learn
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
- **Backend**: Python, Flask
- **Machine Learning**: Scikit-Learn, Pandas, NumPy, Joblib
- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Chart.js
