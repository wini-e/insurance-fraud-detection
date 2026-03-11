from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Boolean
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

DATABASE_URL = "sqlite:///./insurance_fraud.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="Analyst") # Admin or Analyst

class Claim(Base):
    __tablename__ = "claims"
    id = Column(Integer, primary_key=True, index=True)
    claim_id = Column(String, unique=True, index=True)
    insurance_type = Column(String) # Automobile, Health, Property
    customer_id = Column(String)
    claim_amount = Column(Float)
    incident_type = Column(String)
    vehicle_damage = Column(String, nullable=True) # Yes/No (Automobile)
    treatment_code = Column(String, nullable=True) # For Health
    property_value = Column(Float, nullable=True) # For Property
    claim_frequency = Column(Integer)
    claim_date = Column(DateTime)
    previous_claims = Column(Integer)
    
    # Ground truth (from dataset)
    fraud_reported = Column(Boolean, nullable=True)
    
    # Model predictions
    prediction = Column(String, nullable=True) # Fraudulent / Genuine
    fraud_probability = Column(Float, nullable=True)
    risk_level = Column(String, nullable=True) # Low / Medium / High
    
    created_at = Column(DateTime, default=datetime.utcnow)

class ModelMetadata(Base):
    __tablename__ = "model_metadata"
    id = Column(Integer, primary_key=True, index=True)
    model_name = Column(String) # e.g., RandomForest
    accuracy = Column(Float)
    precision = Column(Float)
    recall = Column(Float)
    f1_score = Column(Float)
    trained_at = Column(DateTime, default=datetime.utcnow)
    is_active = Column(Boolean, default=False)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

Base.metadata.create_all(bind=engine)
