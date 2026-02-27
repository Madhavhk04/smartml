import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import io
import base64
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression, LinearRegression
from sklearn.cluster import KMeans
from sklearn.metrics import accuracy_score, confusion_matrix, mean_absolute_error, mean_squared_error, r2_score, silhouette_score
from sklearn.preprocessing import StandardScaler, LabelEncoder

def train_and_evaluate(df, target_col, problem_type):
    metrics = {}
    plot_base64 = ""
    explanation = ""

    # Preprocessing
    # Handle non-numeric columns for simple demo purposes
    for col in df.select_dtypes(include=['object']).columns:
        le = LabelEncoder()
        df[col] = le.fit_transform(df[col])

    if problem_type == 'Classification':
        X = df.drop(columns=[target_col])
        y = df[target_col]
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

        model = LogisticRegression(max_iter=1000)
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        
        acc = accuracy_score(y_test, y_pred)
        cm = confusion_matrix(y_test, y_pred)
        
        metrics = {"Accuracy": f"{acc:.2%}"}
        explanation = f"The model learned from the passenger data and can predict survival with {acc:.0%} accuracy. It uses patterns like age, fare, and class to make these decisions."

        # Plot Confusion Matrix
        plt.figure(figsize=(6, 4))
        sns.heatmap(cm, annot=True, fmt='d', cmap='Blues')
        plt.title('Confusion Matrix')
        plt.ylabel('True Label')
        plt.xlabel('Predicted Label')
        
    elif problem_type == 'Regression':
        X = df.drop(columns=[target_col])
        y = df[target_col]
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        model = LinearRegression()
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        
        mae = mean_absolute_error(y_test, y_pred)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        r2 = r2_score(y_test, y_pred)
        
        metrics = {
            "MAE": f"{mae:.2f}",
            "RMSE": f"{rmse:.2f}",
            "R2 Score": f"{r2:.2f}"
        }
        explanation = f"The model predicts house prices based on size and rooms. On average, its predictions are off by about ${mae:,.0f}, which is reasonable given the price variation."

        # Plot Actual vs Predicted
        plt.figure(figsize=(6, 4))
        plt.scatter(y_test, y_pred, alpha=0.5)
        plt.plot([y.min(), y.max()], [y.min(), y.max()], 'r--', lw=2)
        plt.xlabel('Actual Price')
        plt.ylabel('Predicted Price')
        plt.title('Actual vs Predicted Prices')

    elif problem_type == 'Unsupervised':
        X = df.copy()
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        model = KMeans(n_clusters=4, random_state=42)
        clusters = model.fit_predict(X_scaled)
        
        sil = silhouette_score(X_scaled, clusters)
        
        metrics = {"Silhouette Score": f"{sil:.2f}"}
        explanation = "The model automatically grouped customers into 4 distinct segments based on their income and spending habits, without being told any labels beforehand."

        # Plot Clusters
        plt.figure(figsize=(6, 4))
        plt.scatter(X.iloc[:, 0], X.iloc[:, 1], c=clusters, cmap='viridis', marker='o', alpha=0.6)
        plt.xlabel('Annual Income')
        plt.ylabel('Spending Score')
        plt.title('Customer Segments')

    # Save plot to base64
    buf = io.BytesIO()
    plt.tight_layout()
    plt.savefig(buf, format='png')
    buf.seek(0)
    plot_base64 = base64.b64encode(buf.read()).decode('utf-8')
    plt.close()

    return {
        "metrics": metrics,
        "explanation": explanation,
        "plot_base64": plot_base64,
        "model_type": str(model).split('(')[0]
    }
