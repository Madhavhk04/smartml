import pandas as pd
import numpy as np
from sklearn.datasets import make_classification, make_regression, make_blobs

def load_titanic():
    """Simulates Titanic dataset for classification."""
    X, y = make_classification(n_samples=500, n_features=4, n_informative=3, n_redundant=0, random_state=42)
    df = pd.DataFrame(X, columns=['Age', 'Fare', 'SibSp', 'Parch'])
    df['Survived'] = y
    # Add some categorical-like noise
    df['Sex'] = np.random.choice(['male', 'female'], size=500)
    df['Embarked'] = np.random.choice(['S', 'C', 'Q'], size=500)
    return df, 'Survived', 'Classification'

def load_house_prices():
    """Simulates House Prices dataset for regression."""
    X, y = make_regression(n_samples=500, n_features=3, noise=10, random_state=42)
    df = pd.DataFrame(X, columns=['SquareFeet', 'NumBedrooms', 'Age'])
    # Scale to look like real house prices
    df['SquareFeet'] = (df['SquareFeet'] * 500) + 2000
    df['NumBedrooms'] = np.abs(df['NumBedrooms']).astype(int) + 1
    df['Age'] = np.abs(df['Age'] * 10)
    y = (y * 1000) + 300000
    df['Price'] = y
    return df, 'Price', 'Regression'

def load_customer_segmentation():
    """Simulates Customer Segmentation dataset for clustering."""
    X, _ = make_blobs(n_samples=500, centers=4, cluster_std=1.0, random_state=42)
    df = pd.DataFrame(X, columns=['Annual_Income', 'Spending_Score'])
    # Scale to look realistic
    df['Annual_Income'] = (df['Annual_Income'] * 10) + 50
    df['Spending_Score'] = (df['Spending_Score'] * 10) + 50
    return df, None, 'Unsupervised'

DATASETS = {
    "Titanic Dataset": load_titanic,
    "House Price Dataset": load_house_prices,
    "Customer Segmentation": load_customer_segmentation
}

def get_dataset(name):
    if name not in DATASETS:
        raise ValueError(f"Dataset {name} not found")
    return DATASETS[name]()
