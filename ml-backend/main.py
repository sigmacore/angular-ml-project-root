from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

# Configure CORS to allow requests from the Angular frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

class PredictionRequest(BaseModel):
    product_id: str
    price: float
    promotion: bool

@app.post("/predict")
async def predict(request: PredictionRequest):
    prediction = round(random.uniform(10, 100), 2)
    return {
        "product_id": request.product_id,
        "prediction": prediction,
        "model_version": "v0.1-mock",
    }