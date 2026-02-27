from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dataset_loader import get_dataset
from ml_engine import train_and_evaluate
import uvicorn

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DatasetRequest(BaseModel):
    dataset_name: str

@app.get("/")
def read_root():
    return {"message": "SmartML Backend is running"}

@app.post("/run-model")
def run_model(request: DatasetRequest):
    try:
        # Load dataset
        df, target_col, problem_type = get_dataset(request.dataset_name)
        
        # Run ML Pipeline
        result = train_and_evaluate(df, target_col, problem_type)
        
        return {
            "problem_type": problem_type,
            "model_used": result["model_type"],
            "metrics": result["metrics"],
            "explanation": result["explanation"],
            "plot_base64": result["plot_base64"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
