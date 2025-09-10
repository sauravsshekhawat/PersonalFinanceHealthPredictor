from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.preprocessing import StandardScaler
import joblib
import os
from datetime import datetime
import logging

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class FinancialHealthPredictor:
    def __init__(self):
        self.health_score_scaler = StandardScaler()
        self.distress_classifier = RandomForestClassifier(n_estimators=100, random_state=42)
        self.time_to_trouble_regressor = RandomForestRegressor(n_estimators=100, random_state=42)
        self.is_trained = False
        
    def prepare_features(self, data):
        """Extract features from financial profile data"""
        features = []
        
        # Basic financial metrics
        monthly_income = data.get('monthlyIncome', 0)
        monthly_expenses = data.get('monthlyExpenses', 0)
        total_debt = data.get('totalDebt', 0)
        emergency_fund = data.get('emergencyFund', 0)
        credit_score = data.get('creditScore', 600)  # Default to average
        
        # Calculated ratios
        debt_to_income_ratio = total_debt / monthly_income if monthly_income > 0 else 0
        emergency_fund_ratio = emergency_fund / monthly_expenses if monthly_expenses > 0 else 0
        savings_rate = (monthly_income - monthly_expenses) / monthly_income if monthly_income > 0 else 0
        
        # Credit utilization (simplified)
        credit_cards = data.get('creditCards', [])
        total_credit_used = sum(card.get('balance', 0) for card in credit_cards)
        total_credit_limit = sum(card.get('creditLimit', 0) for card in credit_cards)
        credit_utilization = total_credit_used / total_credit_limit if total_credit_limit > 0 else 0
        
        features = [
            monthly_income,
            monthly_expenses,
            debt_to_income_ratio,
            emergency_fund_ratio,
            savings_rate,
            credit_utilization,
            credit_score,
            len(credit_cards),
            len(data.get('loans', [])),
            total_debt
        ]
        
        return np.array(features).reshape(1, -1)
    
    def calculate_health_score(self, features):
        """Calculate financial health score (0-100)"""
        features_flat = features[0]
        
        monthly_income = features_flat[0]
        monthly_expenses = features_flat[1]
        debt_to_income_ratio = features_flat[2]
        emergency_fund_ratio = features_flat[3]
        savings_rate = features_flat[4]
        credit_utilization = features_flat[5]
        credit_score = features_flat[6]
        
        score = 0
        
        # Debt-to-income ratio (25% weight)
        if debt_to_income_ratio <= 0.2:
            score += 25
        elif debt_to_income_ratio <= 0.4:
            score += 20
        elif debt_to_income_ratio <= 0.6:
            score += 10
        
        # Emergency fund (20% weight)
        if emergency_fund_ratio >= 6:
            score += 20
        elif emergency_fund_ratio >= 3:
            score += 15
        elif emergency_fund_ratio >= 1:
            score += 10
        elif emergency_fund_ratio > 0:
            score += 5
        
        # Credit utilization (20% weight)
        if credit_utilization <= 0.1:
            score += 20
        elif credit_utilization <= 0.3:
            score += 15
        elif credit_utilization <= 0.5:
            score += 10
        elif credit_utilization <= 0.8:
            score += 5
        
        # Savings rate (15% weight)
        if savings_rate >= 0.2:
            score += 15
        elif savings_rate >= 0.1:
            score += 12
        elif savings_rate >= 0.05:
            score += 8
        elif savings_rate > 0:
            score += 4
        
        # Credit score (20% weight)
        if credit_score >= 750:
            score += 20
        elif credit_score >= 700:
            score += 16
        elif credit_score >= 650:
            score += 12
        elif credit_score >= 600:
            score += 8
        elif credit_score >= 550:
            score += 4
        
        return min(100, max(0, score))
    
    def predict_distress_risk(self, health_score):
        """Predict financial distress risk based on health score"""
        if health_score >= 80:
            return "LOW"
        elif health_score >= 60:
            return "MEDIUM" 
        elif health_score >= 40:
            return "HIGH"
        else:
            return "CRITICAL"
    
    def predict_time_to_trouble(self, features, health_score):
        """Predict months until potential financial trouble"""
        features_flat = features[0]
        savings_rate = features_flat[4]
        emergency_fund_ratio = features_flat[3]
        
        # Simple heuristic-based prediction
        if health_score >= 80:
            return None  # No trouble predicted
        elif health_score >= 60:
            return 24 if savings_rate > 0 else 12
        elif health_score >= 40:
            return 12 if emergency_fund_ratio > 1 else 6
        else:
            return 3 if emergency_fund_ratio > 0.5 else 1
    
    def generate_recommendations(self, features, health_score):
        """Generate personalized financial recommendations"""
        features_flat = features[0]
        debt_to_income_ratio = features_flat[2]
        emergency_fund_ratio = features_flat[3] 
        savings_rate = features_flat[4]
        credit_utilization = features_flat[5]
        
        recommendations = []
        
        if debt_to_income_ratio > 0.4:
            recommendations.append({
                "type": "debt_reduction",
                "priority": "high",
                "message": "Your debt-to-income ratio is high. Focus on paying down high-interest debt first.",
                "action": "Consider the debt avalanche method to minimize interest payments."
            })
        
        if emergency_fund_ratio < 3:
            recommendations.append({
                "type": "emergency_fund", 
                "priority": "high" if emergency_fund_ratio < 1 else "medium",
                "message": "Build an emergency fund covering 3-6 months of expenses.",
                "action": "Start with a small goal of $1,000 and gradually increase."
            })
        
        if savings_rate < 0.1:
            recommendations.append({
                "type": "savings_increase",
                "priority": "medium", 
                "message": "Aim to save at least 10% of your income.",
                "action": "Review your expenses and identify areas to cut back."
            })
        
        if credit_utilization > 0.3:
            recommendations.append({
                "type": "credit_utilization",
                "priority": "medium",
                "message": "Keep credit card utilization below 30%.",
                "action": "Pay down credit card balances or request credit limit increases."
            })
        
        return recommendations

# Initialize predictor
predictor = FinancialHealthPredictor()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "ML Financial Predictions"
    })

@app.route('/predict/health-score', methods=['POST'])
def predict_health_score():
    """Predict financial health score"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        features = predictor.prepare_features(data)
        health_score = predictor.calculate_health_score(features)
        
        return jsonify({
            "health_score": int(health_score),
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Error predicting health score: {str(e)}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/predict/distress-risk', methods=['POST'])
def predict_distress_risk():
    """Predict financial distress risk"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        features = predictor.prepare_features(data)
        health_score = predictor.calculate_health_score(features)
        distress_risk = predictor.predict_distress_risk(health_score)
        
        return jsonify({
            "distress_risk": distress_risk,
            "health_score": int(health_score),
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Error predicting distress risk: {str(e)}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/predict/time-to-trouble', methods=['POST'])  
def predict_time_to_trouble():
    """Predict months until potential financial trouble"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        features = predictor.prepare_features(data)
        health_score = predictor.calculate_health_score(features)
        months_to_trouble = predictor.predict_time_to_trouble(features, health_score)
        
        return jsonify({
            "months_to_trouble": months_to_trouble,
            "health_score": int(health_score),
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Error predicting time to trouble: {str(e)}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/predict/comprehensive', methods=['POST'])
def comprehensive_prediction():
    """Get all predictions and recommendations in one call"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        features = predictor.prepare_features(data)
        health_score = predictor.calculate_health_score(features)
        distress_risk = predictor.predict_distress_risk(health_score)
        months_to_trouble = predictor.predict_time_to_trouble(features, health_score)
        recommendations = predictor.generate_recommendations(features, health_score)
        
        return jsonify({
            "health_score": int(health_score),
            "distress_risk": distress_risk,
            "months_to_trouble": months_to_trouble,
            "recommendations": recommendations,
            "timestamp": datetime.now().isoformat(),
            "confidence": 0.85  # Static confidence for now
        })
        
    except Exception as e:
        logger.error(f"Error in comprehensive prediction: {str(e)}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/recommendations', methods=['POST'])
def get_recommendations():
    """Get personalized financial recommendations"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        features = predictor.prepare_features(data)
        health_score = predictor.calculate_health_score(features)
        recommendations = predictor.generate_recommendations(features, health_score)
        
        return jsonify({
            "recommendations": recommendations,
            "health_score": int(health_score),
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Error generating recommendations: {str(e)}")
        return jsonify({"error": "Internal server error"}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)