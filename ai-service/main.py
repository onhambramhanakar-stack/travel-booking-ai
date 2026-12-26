from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Trip(BaseModel):
    destination:str
    days:int
    budget:int

@app.post("/ai-plan")
def plan(trip:Trip):
    return {
        "plan": f"AI commercial brief for {trip.destination}: build a {trip.days}-day itinerary inside Rs. {trip.budget}.",
        "client_summary": {
            "headline": f"{trip.destination} is ready for a {trip.days}-day client proposal",
            "summary": f"TravelAI suggests positioning this trip around budget discipline, clear itinerary pacing, and high-fit hotel recommendations under Rs. {trip.budget}.",
            "best_for": [
                "Commercial travel proposals",
                "Client-ready summary delivery",
                "Budget-aware itinerary planning"
            ]
        },
        "modules": [
            "Destination matching",
            "Budget and duration planning",
            "Recommendation summary generation"
        ]
    }
