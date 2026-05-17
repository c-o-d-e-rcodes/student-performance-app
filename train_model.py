"""
Student Performance Predictor - Model Training Script
Author: Solution Template
Date: 2024
Description: Trains a regression model to predict student grades using feature engineering
             and ensemble methods.
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import pickle
import warnings
warnings.filterwarnings('ignore')

# =====================================================================
# 1. DATA LOADING & EXPLORATION
# =====================================================================

def load_data(filepath='student_data.csv'):
    """Load student performance dataset"""
    print("[INFO] Loading dataset...")
    df = pd.read_csv(filepath)
    print(f"Dataset shape: {df.shape}")
    print(f"Columns: {df.columns.tolist()}")
    return df

def explore_data(df):
    """Explore dataset characteristics"""
    print("\n[INFO] Data Exploration:")
    print(f"Missing values:\n{df.isnull().sum()}")
    print(f"\nData types:\n{df.dtypes}")
    print(f"\nBasic statistics:\n{df.describe()}")
    return df

# =====================================================================
# 2. FEATURE ENGINEERING
# =====================================================================

def feature_engineering(df):
    """
    Create meaningful features from raw data
    """
    print("\n[INFO] Performing Feature Engineering...")
    
    # Create a copy to avoid modifying original
    df_processed = df.copy()
    
    # Numerical features normalization
    numerical_features = ['attendance', 'homework_score', 'participation', 'previous_gpa']
    for col in numerical_features:
        if col in df_processed.columns:
            # Create interaction features
            df_processed[f'{col}_squared'] = df_processed[col] ** 2
    
    # Create composite score
    if all(col in df_processed.columns for col in ['homework_score', 'participation']):
        df_processed['engagement_score'] = (
            df_processed['homework_score'] * 0.5 + 
            df_processed['participation'] * 0.5
        )
    
    # Handle categorical features
    categorical_features = df_processed.select_dtypes(include=['object']).columns.tolist()
    label_encoders = {}
    
    for col in categorical_features:
        if col not in ['student_id', 'name']:  # Don't encode identifiers
            le = LabelEncoder()
            df_processed[col] = le.fit_transform(df_processed[col].astype(str))
            label_encoders[col] = le
    
    print(f"✓ Created {len(df_processed.columns) - len(df.columns)} new features")
    return df_processed, label_encoders

# =====================================================================
# 3. DATA PREPROCESSING
# =====================================================================

def preprocess_data(df_processed):
    """
    Prepare data for model training
    """
    print("\n[INFO] Preprocessing data...")
    
    # Define features and target
    target_col = 'final_grade'  # Adjust based on your dataset
    
    # Drop non-predictive columns
    drop_cols = ['student_id', 'name', 'email']
    features_to_drop = [col for col in drop_cols if col in df_processed.columns]
    
    X = df_processed.drop(columns=features_to_drop + [target_col], errors='ignore')
    y = df_processed[target_col]
    
    # Handle missing values
    X = X.fillna(X.mean(numeric_only=True))
    
    print(f"✓ Feature matrix shape: {X.shape}")
    print(f"✓ Target variable shape: {y.shape}")
    
    return X, y

# =====================================================================
# 4. MODEL TRAINING
# =====================================================================

def train_models(X, y):
    """
    Train multiple regression models and ensemble
    """
    print("\n[INFO] Training models...")
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Standardize features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    models = {}
    results = {}
    
    # 1. Linear Regression
    print("\n  Training Linear Regression...")
    lr = LinearRegression()
    lr.fit(X_train_scaled, y_train)
    y_pred_lr = lr.predict(X_test_scaled)
    results['Linear Regression'] = {
        'model': lr,
        'r2': r2_score(y_test, y_pred_lr),
        'rmse': np.sqrt(mean_squared_error(y_test, y_pred_lr)),
        'mae': mean_absolute_error(y_test, y_pred_lr)
    }
    models['lr'] = lr
    
    # 2. Random Forest
    print("  Training Random Forest...")
    rf = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
    rf.fit(X_train, y_train)
    y_pred_rf = rf.predict(X_test)
    results['Random Forest'] = {
        'model': rf,
        'r2': r2_score(y_test, y_pred_rf),
        'rmse': np.sqrt(mean_squared_error(y_test, y_pred_rf)),
        'mae': mean_absolute_error(y_test, y_pred_rf)
    }
    models['rf'] = rf
    
    # 3. Gradient Boosting
    print("  Training Gradient Boosting...")
    gb = GradientBoostingRegressor(n_estimators=100, random_state=42)
    gb.fit(X_train, y_train)
    y_pred_gb = gb.predict(X_test)
    results['Gradient Boosting'] = {
        'model': gb,
        'r2': r2_score(y_test, y_pred_gb),
        'rmse': np.sqrt(mean_squared_error(y_test, y_pred_gb)),
        'mae': mean_absolute_error(y_test, y_pred_gb)
    }
    models['gb'] = gb
    
    # Print results
    print("\n[RESULTS] Model Performance:")
    print("=" * 70)
    for model_name, metrics in results.items():
        print(f"\n{model_name}:")
        print(f"  R² Score:  {metrics['r2']:.4f}")
        print(f"  RMSE:      {metrics['rmse']:.4f}")
        print(f"  MAE:       {metrics['mae']:.4f}")
    
    # Select best model (highest R²)
    best_model_name = max(results.items(), key=lambda x: x[1]['r2'])[0]
    best_model = results[best_model_name]['model']
    
    print(f"\n✓ Best Model: {best_model_name}")
    
    return best_model, scaler, X, models, results

# =====================================================================
# 5. SAVE MODEL
# =====================================================================

def save_model(model, scaler, model_path='student_performance_model.pkl'):
    """Save trained model and scaler"""
    print(f"\n[INFO] Saving model to {model_path}...")
    
    model_data = {
        'model': model,
        'scaler': scaler
    }
    
    with open(model_path, 'wb') as f:
        pickle.dump(model_data, f)
    
    print("✓ Model saved successfully!")
    return model_path

# =====================================================================
# MAIN EXECUTION
# =====================================================================

if __name__ == "__main__":
    print("="*70)
    print("STUDENT PERFORMANCE PREDICTOR - MODEL TRAINING")
    print("="*70)
    
    try:
        # Load data (using sample data - replace with actual dataset)
        df = load_data()
        df = explore_data(df)
        
        # Feature engineering
        df_processed, le_dict = feature_engineering(df)
        
        # Preprocessing
        X, y = preprocess_data(df_processed)
        
        # Train models
        best_model, scaler, X, all_models, results = train_models(X, y)
        
        # Save model
        save_model(best_model, scaler)
        
        print("\n" + "="*70)
        print("✓ MODEL TRAINING COMPLETED SUCCESSFULLY!")
        print("="*70)
        
    except Exception as e:
        print(f"\n✗ ERROR: {str(e)}")
        import traceback
        traceback.print_exc()
