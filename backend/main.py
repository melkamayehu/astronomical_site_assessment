from fastapi import FastAPI, Query
from routers import locations,environment,suitability

app = FastAPI(
    title="AstroSite API",
    description="Astronomical Observing Site Assessment API",
    version="1.0.0"
)
app.include_router(locations.router)
app.include_router(environment.router)
app.include_router(suitability.router)

@app.get("/")
def home():
    return {
        "message": "Welcome to AstroSite API"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


        
