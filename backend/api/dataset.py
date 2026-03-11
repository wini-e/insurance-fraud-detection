from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from backend.models.database import get_db, Claim
import pandas as pd
import io

router = APIRouter()

@router.post("/upload")
async def upload_dataset(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed")

    contents = await file.read()
    try:
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading CSV: {str(e)}")
    
    # Save the dataframe or process it
    # We will save it to disk for training purposes
    dataset_path = f"dataset/{file.filename}"
    df.to_csv(dataset_path, index=False)
    
    # Basic EDA stats
    stats = {
        "total_records": len(df),
        "columns": list(df.columns),
        "missing_values": df.isnull().sum().to_dict(),
        "preview": df.head(5).to_dict(orient="records")
    }
    
    return {"message": "Dataset uploaded successfully", "filename": file.filename, "stats": stats}

@router.get("/stats")
def get_dataset_stats(filename: str = "dataset.csv"):
    try:
        df = pd.read_csv(f"dataset/{filename}")
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Dataset not found")
        
    stats = {
        "total_claims": len(df),
        "insurance_types": df['insurance_type'].value_counts().to_dict() if 'insurance_type' in df.columns else {},
        "fraud_distribution": df['fraud_reported'].value_counts().to_dict() if 'fraud_reported' in df.columns else {}
    }
    return stats
