from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.models.database import get_db, ModelMetadata
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from pydantic import BaseModel
import joblib
import os

from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import SVC

router = APIRouter()

class TrainRequest(BaseModel):
    dataset_name: str
    target_column: str = "fraud_reported"

def train_and_evaluate(model, X_train, y_train, X_test, y_test, name):
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average='binary', zero_division=0)
    rec = recall_score(y_test, y_pred, average='binary', zero_division=0)
    f1 = f1_score(y_test, y_pred, average='binary', zero_division=0)
    
    return {
        "model_name": name,
        "accuracy": float(acc),
        "precision": float(prec),
        "recall": float(rec),
        "f1_score": float(f1),
        "model_obj": model
    }

@router.post("/train")
def train_models(req: TrainRequest, db: Session = Depends(get_db)):
    try:
        df = pd.read_csv(f"dataset/{req.dataset_name}")
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Dataset not found")
        
    if req.target_column not in df.columns:
        raise HTTPException(status_code=400, detail=f"Target column '{req.target_column}' not found in dataset")
        
    X = df.drop(columns=[req.target_column])
    y = df[req.target_column].astype(int) # Ensure binary integer classes
    
    # Identify numeric and categorical cols
    numeric_features = X.select_dtypes(include=['int64', 'float64']).columns
    categorical_features = X.select_dtypes(include=['object', 'bool']).columns
    
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
    ])
    categorical_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='constant', fill_value='missing')),
        ('onehot', OneHotEncoder(handle_unknown='ignore'))
    ])
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numeric_features),
            ('cat', categorical_transformer, categorical_features)
        ]
    )
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Transform pipelines
    X_train_transformed = preprocessor.fit_transform(X_train)
    X_test_transformed = preprocessor.transform(X_test)
    
    # Save preprocessor
    joblib.dump(preprocessor, "backend/training/preprocessor.pkl")
    
    # Models as requested
    models = {
        "Decision Tree": DecisionTreeClassifier(random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=100, random_state=42),
        "KNN": KNeighborsClassifier(n_neighbors=5),
        "Logistic Regression": LogisticRegression(random_state=42, max_iter=1000),
        "Naïve Bayes": GaussianNB(),
        "SVM": SVC(probability=True, random_state=42)
    }
    
    results = []
    best_model_name = ""
    best_f1 = -1
    best_model_obj = None
    
    for name, clf in models.items():
        res = train_and_evaluate(clf, X_train_transformed, y_train, X_test_transformed, y_test, name)
        results.append(res)
        
        if res["f1_score"] > best_f1:
            best_f1 = res["f1_score"]
            best_model_name = name
            best_model_obj = res["model_obj"]
            
        # Optional: Save to DB
        meta = ModelMetadata(
            model_name=res["model_name"],
            accuracy=res["accuracy"],
            precision=res["precision"],
            recall=res["recall"],
            f1_score=res["f1_score"]
        )
        db.add(meta)
    
    db.commit()
    
    # Save the best model
    joblib.dump(best_model_obj, "backend/training/best_model.pkl")
    with open("backend/training/best_model_info.txt", "w") as f:
        f.write(best_model_name)
    
    # Clean output to exclude object
    output = []
    for r in results:
        del r["model_obj"]
        output.append(r)
        
    return {"message": f"Successfully trained {len(models)} models and saved {best_model_name} as best.", "best_model": best_model_name, "results": output}

@router.get("/comparison")
def get_model_comparison(db: Session = Depends(get_db)):
    records = db.query(ModelMetadata).order_by(ModelMetadata.id.desc()).limit(20).all()
    # Unique latest models
    seen = set()
    latest_models = []
    for r in records:
        if r.model_name not in seen:
            seen.add(r.model_name)
            latest_models.append({
                "model_name": r.model_name,
                "accuracy": r.accuracy,
                "precision": r.precision,
                "recall": r.recall,
                "f1_score": r.f1_score,
                "trained_at": r.trained_at
            })
    return latest_models
