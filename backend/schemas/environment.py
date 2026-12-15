
from pydantic import BaseModel
from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field

from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models.observation import Observation
from models.location import Location
from schemas.environment import ObservationCreate, ObservationResponse



class EnvironmentalData(BaseModel):
    latitude: float
    longitude: float
    temperature: float
    humidity: float
    cloud_cover: float
    wind_speed: float




class ObservationCreate(BaseModel):
    location_id: int
    observed_at: datetime | None = None

    temperature_c: float | None = None
    humidity_pct: float | None = Field(default=None, ge=0, le=100)
    cloud_cover_pct: float | None = Field(default=None, ge=0, le=100)
    wind_speed_m_s: float | None = Field(default=None, ge=0)

    source: str = "manual"


class ObservationResponse(BaseModel):
    id: int
    location_id: int
    observed_at: datetime

    temperature_c: float | None
    humidity_pct: float | None
    cloud_cover_pct: float | None
    wind_speed_m_s: float | None
    source: str | None

    model_config = ConfigDict(from_attributes=True)

@router.post(
    "/environment/observations",
    response_model=ObservationResponse,
    status_code=status.HTTP_201_CREATED
)
def create_observation(
    observation_data: ObservationCreate,
    db: Session = Depends(get_db)
):
    # Check whether the location exists
    location = db.query(Location).filter(
        Location.id == observation_data.location_id
    ).first()

    if not location:
        raise HTTPException(
            status_code=404,
            detail="Location not found"
        )

    # Create a new observation
    new_observation = Observation(
        location_id=observation_data.location_id,
        observed_at=observation_data.observed_at or datetime.now(timezone.utc),
        temperature_c=observation_data.temperature_c,
        humidity_pct=observation_data.humidity_pct,
        cloud_cover_pct=observation_data.cloud_cover_pct,
        wind_speed_m_s=observation_data.wind_speed_m_s,
        source=observation_data.source
    )

    # Save to PostgreSQL
    db.add(new_observation)
    db.commit()
    db.refresh(new_observation)

    return new_observation

