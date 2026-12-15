
from database import engine, Base

# Register the models
from models import Location, Observation

# Create database tables
Base.metadata.create_all(bind=engine)

print("AstroSite tables created successfully!")
