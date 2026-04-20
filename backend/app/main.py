from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import crowd, queues, ai, nav, alert

app = FastAPI(title="SmartVenue AI API")

# Allow CORS for everything in this demonstration/prototype
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(crowd.router, prefix="/api/v1/crowd", tags=["Crowd"])
app.include_router(queues.router, prefix="/api/v1/queues", tags=["Queues"])
app.include_router(ai.router, prefix="/api/v1/ai", tags=["AI Assistant"])
app.include_router(nav.router, prefix="/api/v1/nav", tags=["Navigation"])
app.include_router(alert.router, prefix="/api/v1/alerts", tags=["Alerts"])

@app.get("/")
def read_root():
    return {"message": "Welcome to SmartVenue AI API"}
