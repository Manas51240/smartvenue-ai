from fastapi import APIRouter
from typing import List
from ..models import CrowdData
import random

router = APIRouter()

MOCK_ZONES = [
    {"zone_id": "z1", "name": "North Gate", "capacity": 5000},
    {"zone_id": "z2", "name": "South Gate", "capacity": 3000},
    {"zone_id": "z3", "name": "Food Court A", "capacity": 1000},
    {"zone_id": "z4", "name": "Food Court B", "capacity": 800},
    {"zone_id": "z5", "name": "Merchandise Zone", "capacity": 500},
]

@router.get("/density", response_model=List[CrowdData])
def get_crowd_density():
    # Simulate real-time data
    data = []
    for zone in MOCK_ZONES:
        density = random.uniform(0.1, 0.95)
        visitors = int(density * zone["capacity"])
        data.append(CrowdData(
            zone_id=zone["zone_id"],
            name=zone["name"],
            density_level=density,
            visitor_count=visitors
        ))
    return data
