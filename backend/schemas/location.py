from pydantic import BaseModel


class Location(BaseModel):
    id: int
    name: str
    region: str
    latitude: float
    longitude: float