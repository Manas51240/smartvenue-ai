from pydantic import BaseModel
from typing import List, Optional

class MapNode(BaseModel):
    id: str
    lat: float
    lng: float
    name: str

class CrowdData(BaseModel):
    zone_id: str
    name: str
    density_level: float  # 0.0 to 1.0 (empty to packed)
    visitor_count: int

class QueueStatus(BaseModel):
    facility_id: str
    name: str
    type: str  # 'food', 'washroom', 'entry'
    wait_time_minutes: int
    trend: str  # 'increasing', 'decreasing', 'stable'
    recommended: bool

class ChatRequest(BaseModel):
    query: str

class ChatResponse(BaseModel):
    response: str
    action: Optional[str] = None # e.g., 'navigate', 'show_queue'
    payload: Optional[dict] = None

class AlertMessage(BaseModel):
    title: str
    body: str
    severity: str # 'info', 'warning', 'critical'
