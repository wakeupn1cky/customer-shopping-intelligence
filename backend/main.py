
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(
    title="Customer Shopping Intelligence",
    description="AI-powered electronics product discovery platform",
    version="1.0.0"
)

# Defines the structure of a search request
class SearchRequest(BaseModel):
    query: str

@app.get("/")
def home():
    return {
        "message": "Customer Shopping Intelligence Backend is running!"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "backend": "running"
    }

# Product search endpoint
@app.post("/search")
def search_products(request: SearchRequest):

    return {
        "status": "success",
        "search_query": request.query,
        "message": "Your search was received successfully!",
        "products": []
    }
