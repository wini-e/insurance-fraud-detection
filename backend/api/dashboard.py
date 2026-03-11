from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.models.database import get_db, Claim, ModelMetadata

router = APIRouter()

@router.get("/statistics")
def get_dashboard_statistics(db: Session = Depends(get_db)):
    total_claims = db.query(func.count(Claim.id)).scalar()
    fraudulent_claims = db.query(func.count(Claim.id)).filter(Claim.prediction == "Fraudulent Claim").scalar()
    genuine_claims = total_claims - fraudulent_claims
    
    fraud_rate = (fraudulent_claims / total_claims * 100) if total_claims > 0 else 0
    
    # Optional logic for charts (aggregation)
    # Claims by insurance_type
    claims_by_type = db.query(Claim.insurance_type, func.count(Claim.id)).group_by(Claim.insurance_type).all()
    type_stats = {t: c for t, c in claims_by_type}
    
    return {
        "cards": {
            "Total Claims": total_claims,
            "Fraudulent Claims": fraudulent_claims,
            "Genuine Claims": genuine_claims,
            "Fraud Rate %": round(fraud_rate, 2)
        },
        "charts": {
            "fraud_vs_genuine": {"Fraudulent": fraudulent_claims, "Genuine": genuine_claims},
            "claims_by_type": type_stats
        }
    }

@router.get("/alerts")
def get_fraud_alerts(db: Session = Depends(get_db)):
    # Get all high and medium risk claims
    alerts = db.query(Claim).filter(Claim.risk_level.in_(["High", "Medium"])).order_by(Claim.id.desc()).all()
    
    result = []
    for a in alerts:
        result.append({
            "claim_id": a.claim_id,
            "insurance_type": a.insurance_type,
            "claim_amount": a.claim_amount,
            "fraud_probability": round(a.fraud_probability * 100, 2) if a.fraud_probability else 0,
            "risk_level": a.risk_level,
            "status": "Pending Review"
        })
        
    return result
