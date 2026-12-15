
from datetime import datetime, timezone

from fastapi import APIRouter, Query, Depends, HTTPException, status
from sqlalchemy.orm import Session

from schemas.environment import (
    EnvironmentalData,
    ObservationCreate,
    ObservationResponse
)

from models.observation import Observation
from models.location import Location
from database import get_db


router = APIRouter()


# 1. Get environmental data using coordinates
# Currently returns placeholder values.
# We will integrate Open-Meteo later.

@router.get("/environment", response_model=EnvironmentalData)
def get_environment(
    latitude: float = Query(..., ge=-90, le=90),
    longitude: float = Query(..., ge=-180, le=180)
):
    return {
        "latitude": latitude,
        "longitude": longitude,
        "temperature": 20,
        "humidity": 45,
        "cloud_cover": 10,
        "wind_speed": 5
    }


# 2. Get environmental observations for a selected location

@router.get(
    "/environment/location/{location_id}",
    response_model=list[ObservationResponse]
)
def get_observations_by_location(
    location_id: int,
    db: Session = Depends(get_db)
):
    observations = (
        db.query(Observation)
        .filter(Observation.location_id == location_id)
        .order_by(Observation.observed_at.desc())
        .all()
    )

    if not observations:
        raise HTTPException(
            status_code=404,
            detail="No observations found for this location"
        )

    return observations


# 3. Save a new environmental observation in PostgreSQL

@router.post(
    "/environment/observations",
    response_model=ObservationResponse,
    status_code=status.HTTP_201_CREATED
)
def create_observation(
    observation_data: ObservationCreate,
    db: Session = Depends(get_db)
):
    # Check whether the selected location exists
    location = (
        db.query(Location)
        .filter(Location.id == observation_data.location_id)
        .first()
    )

    if not location:
        raise HTTPException(
            status_code=404,
            detail="Location not found"
        )

    # Create the observation
    new_observation = Observation(
        location_id=observation_data.location_id,
        observed_at=(
            observation_data.observed_at
            or datetime.now(timezone.utc)
        ),
        temperature_c=observation_data.temperature_c,
        humidity_pct=observation_data.humidity_pct,
        cloud_cover_pct=observation_data.cloud_cover_pct,
        wind_speed_m_s=observation_data.wind_speed_m_s,
        source=observation_data.source
    )

    # Save the observation to PostgreSQL
    db.add(new_observation)
    db.commit()
    db.refresh(new_observation)

    return new_observation

