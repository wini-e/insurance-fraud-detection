# 🛡️ Insurance Fraud Detection System

A Machine Learning based system designed to identify **fraudulent insurance claims** by analyzing claim patterns, customer behavior, and claim details. The system helps insurance companies detect suspicious claims early and reduce financial losses.

---

## 📌 Project Overview

Insurance fraud is a major challenge for insurance companies worldwide. Fraudulent claims lead to billions of dollars in losses every year. This project applies **Machine Learning techniques** to detect potentially fraudulent insurance claims by analyzing historical claim data.

The system evaluates different parameters such as:

* Claim amount
* Claim frequency
* Previous claim history
* Incident type
* Property value
* Treatment codes
* Insurance category

Based on these parameters, the model predicts whether a claim is **fraudulent or genuine**.

---

## 🎯 Objectives

* Detect fraudulent insurance claims using machine learning
* Analyze patterns in historical claim data
* Reduce financial losses caused by fraud
* Improve efficiency of insurance claim processing
* Support insurance analysts in identifying high-risk claims

---

## 🧠 Machine Learning Approach

The project follows a standard **Machine Learning Pipeline**:

### 1️⃣ Data Collection

Historical insurance claim data containing claim details and fraud labels.

### 2️⃣ Data Preprocessing

* Handling missing values
* Encoding categorical variables
* Removing duplicates
* Feature scaling

### 3️⃣ Exploratory Data Analysis (EDA)

Understanding the dataset through visualizations:

* Fraud vs Non-Fraud distribution
* Claim amount patterns
* Correlation between features

### 4️⃣ Model Training

Multiple machine learning models can be applied such as:

* Logistic Regression
* Decision Tree
* Random Forest
* XGBoost

### 5️⃣ Model Evaluation

Performance evaluated using:

* Accuracy
* Precision
* Recall
* F1 Score
* Confusion Matrix

---

## 📊 System Features

✔ Fraud Prediction System
✔ Claim Data Analysis
✔ Exploratory Data Visualizations
✔ Fraud Risk Identification
✔ Machine Learning Model Training

---

## 📂 Project Structure

```
insurance-fraud-detection
│
├── dataset
│   └── insurance_claims.csv
│
├── notebooks
│   └── data_analysis.ipynb
│
├── models
│   └── fraud_detection_model.pkl
│
├── backend
│   └── fraud_model.py
│
├── requirements.txt
│
└── README.md
```

---

## 📈 Example Dataset Features

| Feature         | Description                              |
| --------------- | ---------------------------------------- |
| claim_id        | Unique claim identifier                  |
| insurance_type  | Automobile / Health / Property           |
| claim_amount    | Amount claimed                           |
| incident_type   | Type of incident                         |
| claim_frequency | Number of claims by the customer         |
| previous_claims | Historical claims                        |
| property_value  | Property value (for property insurance)  |
| fraud_reported  | Target variable (0 = Genuine, 1 = Fraud) |

---

## ⚙️ Technologies Used

* Python
* Pandas
* NumPy
* Scikit-Learn
* Matplotlib
* Seaborn
* Jupyter Notebook

---

## 🚀 How to Run the Project

1️⃣ Clone the repository

```
git clone https://github.com/wini-e/insurance-fraud-detection.git
```

2️⃣ Navigate to the project folder

```
cd insurance-fraud-detection
```

3️⃣ Install dependencies

```
pip install -r requirements.txt
```

4️⃣ Run the model

```
python fraud_model.py
```

---

## 📊 Sample Output

The model predicts whether an insurance claim is:

```
Fraudulent Claim
or
Genuine Claim
```

based on the input claim parameters.

---

## 🔍 Future Improvements

* Deep learning based fraud detection
* Real-time fraud prediction system
* Integration with insurance claim management systems
* Advanced anomaly detection models

---

## 👩‍💻 Author

**Yashashwini Reddy**
BTech IT – VIT Pune

---

## ⭐ If you found this project useful

Give it a ⭐ on GitHub!
