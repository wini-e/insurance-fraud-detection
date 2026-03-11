from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.models.database import get_db, Claim
from pydantic import BaseModel
import pandas as pd
import joblib
import os

router = APIRouter()

class ClaimPredictionRequest(BaseModel):
    insurance_type: str
    claim_amount: float
    incident_type: str
    claim_frequency: int
    previous_claims: int
    vehicle_damage: str = None
    treatment_code: str = None
    property_value: float = None

@router.post("/claim")
def predict_claim(claim: ClaimPredictionRequest, db: Session = Depends(get_db)):
    if not os.path.exists("backend/training/best_model.pkl") or not os.path.exists("backend/training/preprocessor.pkl"):
        raise HTTPException(status_code=400, detail="Models have not been trained yet.")
        
    model = joblib.load("backend/training/best_model.pkl")
    preprocessor = joblib.load("backend/training/preprocessor.pkl")
    
    # Create DataFrame from input
    input_data = pd.DataFrame([{
        "insurance_type": claim.insurance_type,
        "claim_amount": claim.claim_amount,
        "incident_type": claim.incident_type,
        "claim_frequency": claim.claim_frequency,
        "previous_claims": claim.previous_claims,
        "vehicle_damage": claim.vehicle_damage,
        "treatment_code": claim.treatment_code,
        "property_value": claim.property_value
    }])
    
    # Transform
    try:
        X_transformed = preprocessor.transform(input_data)
        
        # Predict
        prediction = model.predict(X_transformed)[0]
        
        if hasattr(model, "predict_proba"):
            probability = float(model.predict_proba(X_transformed)[0][1])  # Class 1 probability
        else:
            # For linear SVM without proba or defaults
            probability = 0.9 if prediction == 1 else 0.1
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")
        
    risk_level = "Low"
    if probability > 0.75:
        risk_level = "High"
    elif probability > 0.4:
        risk_level = "Medium"
        
    result_str = "Fraudulent Claim" if prediction == 1 else "Genuine Claim"
    
    # Optionally save to database
    db_claim = Claim(
        claim_id=f"CLM-{pd.Timestamp.now().to_now().timestamp()}",
        insurance_type=claim.insurance_type,
        claim_amount=claim.claim_amount,
        incident_type=claim.incident_type,
        claim_frequency=claim.claim_frequency,
        previous_claims=claim.previous_claims,
        prediction=result_str,
        fraud_probability=probability,
        risk_level=risk_level
    )
    db.add(db_claim)
    db.commit()
    
    return {
        "prediction": result_str,
        "fraud_probability_score": f"{probability * 100:.1f}%",
        "risk_level": risk_level
    }
