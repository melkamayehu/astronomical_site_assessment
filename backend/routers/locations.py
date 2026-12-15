
from fastapi import APIRouter
from schemas.location import Location

router = APIRouter()


@router.get("/locations", response_model=list[Location])
def get_locations():
    return [
        Location(
            id=1,
            name="Entoto",
            region="Addis Ababa",
            latitude=9.0833,
            longitude=38.7667
        ),
        Location(
            id=2,
            name="Lalibela",
            region="Amhara",
            latitude=12.0319,
            longitude=39.0475
        ),
        Location(
            id=3,
            name="Gondar",
            region="Amhara",
            latitude=12.6030,
            longitude=37.4521
        )
    ]
