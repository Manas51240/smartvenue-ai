from fastapi import APIRouter
from typing import List
from ..models import QueueStatus
import random

router = APIRouter()

MOCK_FACILITIES = [
    {"facility_id": "f1", "name": "Burger Spot (North)", "type": "food"},
    {"facility_id": "f2", "name": "Pizza Kiosk (South)", "type": "food"},
    {"facility_id": "w1", "name": "Restroom A (Gate 1)", "type": "washroom"},
    {"facility_id": "w2", "name": "Restroom B (Gate 5)", "type": "washroom"},
    {"facility_id": "e1", "name": "Main Entrance", "type": "entry"},
]

@router.get("/status", response_model=List[QueueStatus])
def get_queue_status():
    data = []
    for fac in MOCK_FACILITIES:
        wait_time = random.randint(2, 45)
        trend = random.choice(["increasing", "decreasing", "stable"])
        recommended = wait_time < 15
        
        data.append(QueueStatus(
            facility_id=fac["facility_id"],
            name=fac["name"],
            type=fac["type"],
            wait_time_minutes=wait_time,
            trend=trend,
            recommended=recommended
        ))
    return data
