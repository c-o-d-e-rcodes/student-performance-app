"""
Flask Backend API for Student Performance Predictor
Serves predictions and model information via REST API
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import pandas as pd
import json
from datetime import datetime
import traceback

app = Flask(__name__)
CORS(app)

# =====================================================================
# MODEL INITIALIZATION
# =====================================================================

MODEL_PATH = 'student_performance_model.pkl'
model_data = None

def load_model():
    """Load pre-trained model"""
    global model_data
    try:
        with open(MODEL_PATH, 'rb') as f:
            model_data = pickle.load(f)
        print("✓ Model loaded successfully")
        return True
    except Exception as e:
        print(f"✗ Error loading model: {e}")
        return False

# Load model on startup
if not load_model():
    print("WARNING: Model not found. Predictions will fail.")

# =====================================================================
# HELPER FUNCTIONS
# =====================================================================

def prepare_features(input_data):
    """Convert input data to feature vector"""
    try:
        # Define expected features (adjust based on your model)
        expected_features = [
            'attendance', 'homework_score', 'participation', 'previous_gpa',
            'study_hours', 'class_engagement', 'assignment_completion'
        ]
        
        feature_vector = []
        for feat in expected_features:
            value = input_data.get(feat, 0)
            feature_vector.append(float(value))
        
        return np.array(feature_vector).reshape(1, -1)
    except Exception as e:
        raise ValueError(f"Error preparing features: {str(e)}")

def make_prediction(features):
    """Make prediction using loaded model"""
    try:
        if model_data is None:
            raise RuntimeError("Model not loaded")
        
        model = model_data['model']
        scaler = model_data['scaler']
        
        # Scale features
        features_scaled = scaler.transform(features)
        
        # Make prediction
        prediction = model.predict(features_scaled)[0]
        
        # Get confidence (if available)
        confidence = 0.85  # Placeholder
        
        return {
            'prediction': float(prediction),
            'confidence': confidence,
            'timestamp': datetime.now().isoformat()
        }
    except Exception as e:
        raise RuntimeError(f"Prediction error: {str(e)}")

# =====================================================================
# API ENDPOINTS
# =====================================================================

@app.route('/', methods=['GET'])
def home():
    """API home endpoint"""
    return jsonify({
        'name': 'Student Performance Predictor API',
        'version': '1.0',
        'status': 'running',
        'endpoints': {
            'POST /predict': 'Make a prediction',
            'GET /health': 'Check API health',
            'GET /info': 'Get model information'
        }
    })

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    model_loaded = model_data is not None
    return jsonify({
        'status': 'healthy' if model_loaded else 'unhealthy',
        'model_loaded': model_loaded,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/info', methods=['GET'])
def info():
    """Get model information"""
    return jsonify({
        'model_name': 'Student Performance Predictor',
        'model_type': 'Ensemble Regressor',
        'input_features': [
            'attendance', 'homework_score', 'participation', 'previous_gpa',
            'study_hours', 'class_engagement', 'assignment_completion'
        ],
        'output': 'Predicted Final Grade (0-100)',
        'version': '1.0'
    })

@app.route('/predict', methods=['POST'])
def predict():
    """
    Make prediction endpoint
    Expected JSON format:
    {
        "attendance": 85,
        "homework_score": 90,
        "participation": 80,
        "previous_gpa": 3.5,
        "study_hours": 10,
        "class_engagement": 85,
        "assignment_completion": 95
    }
    """
    try:
        # Get JSON data
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No JSON data provided'}), 400
        
        # Prepare features
        features = prepare_features(data)
        
        # Make prediction
        result = make_prediction(features)
        
        return jsonify({
            'success': True,
            'input': data,
            'output': {
                'predicted_grade': round(result['prediction'], 2),
                'confidence': round(result['confidence'] * 100, 1),
                'interpretation': get_grade_interpretation(result['prediction'])
            }
        }), 200
        
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({
            'error': 'Internal server error',
            'details': str(e)
        }), 500

@app.route('/batch-predict', methods=['POST'])
def batch_predict():
    """Batch prediction endpoint"""
    try:
        data = request.get_json()
        
        if not isinstance(data, list):
            return jsonify({'error': 'Expected list of data'}), 400
        
        results = []
        for item in data:
            try:
                features = prepare_features(item)
                result = make_prediction(features)
                results.append({
                    'input': item,
                    'predicted_grade': round(result['prediction'], 2),
                    'success': True
                })
            except Exception as e:
                results.append({
                    'input': item,
                    'error': str(e),
                    'success': False
                })
        
        return jsonify({'results': results}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# =====================================================================
# UTILITY FUNCTIONS
# =====================================================================

def get_grade_interpretation(grade):
    """Interpret numerical grade"""
    if grade >= 90:
        return "Excellent - Top performer"
    elif grade >= 80:
        return "Good - Strong performance"
    elif grade >= 70:
        return "Satisfactory - Adequate performance"
    elif grade >= 60:
        return "Needs Improvement - Below average"
    else:
        return "Poor - Significant improvement needed"

# =====================================================================
# ERROR HANDLERS
# =====================================================================

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

# =====================================================================
# RUN APPLICATION
# =====================================================================

if __name__ == '__main__':
    print("Starting Student Performance Predictor API...")
    print("Server running on http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)
