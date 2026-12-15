from pydantic import BaseModel, Field

class SuitabilityResult(BaseModel):
    location_id: int
    suitability_score: float = Field(..., ge=0, le=100)
    suitability_level: str
    recommendation: str