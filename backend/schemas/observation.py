from datetime import datetime
from pydantic import BaseModel, Field

class EnvironmentalObservation(BaseModel):
    location_id: int
    observed_at: datetime

    temperature: float
    humidity: float = Field(..., ge=0, le=100)
    cloud_cover: float = Field(..., ge=0, le=100)
    wind_speed: float = Field(..., ge=0)