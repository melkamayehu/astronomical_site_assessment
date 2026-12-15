from fastapi import APIRouter
from schemas.suitability import SuitabilityResult

router = APIRouter()

@router.get("/suitability", response_model=SuitabilityResult)
def get_suitability(location_id: int):
    return SuitabilityResult(
        location_id=location_id,
        suitability_score=85,
        suitability_level="Good",
        recommendation="Suitable for astronomical observation."
    )