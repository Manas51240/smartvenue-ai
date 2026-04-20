from fastapi import APIRouter
from google import genai
import os
from dotenv import load_dotenv
from ..models import ChatRequest, ChatResponse

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
client = None
if api_key:
    client = genai.Client()

router = APIRouter()

SYSTEM_PROMPT = """
You are the SmartVenue AI assistant, helping visitors at a large stadium.
Assume the following context when answering:
- Restroom A has a current wait time of 5 mins, Restroom B is 35 mins.
- North Gate is highly congested.
- Best food option right now is Burger Spot (North) with a 2 min wait.
Be concise, helpful, and friendly.
"""

@router.post("/assistant", response_model=ChatResponse)
def chat_with_assistant(request: ChatRequest):
    if not api_key:
        # Fallback if no API key
        return ChatResponse(
            response="I'm sorry, my AI brain (Gemini API) is currently disconnected. However, I suggest using Restroom A for a shorter wait time!",
            action="show_queue"
        )
    
    try:
        if not client:
            raise Exception("API Key missing")
            
        prompt = f"{SYSTEM_PROMPT}\n\nUser: {request.query}\nResponse:"
        
        response = client.models.generate_content(
            model="gemini-3-flash-preview", 
            contents=prompt
        )
        text_resp = response.text
        
        # Simple action parser (in a real app, use Function Calling / structured output)
        action = None
        if "restroom" in request.query.lower() or "food" in request.query.lower() or "wait" in request.query.lower():
            action = "show_queue"
        elif "route" in request.query.lower() or "where" in request.query.lower():
            action = "navigate"

        return ChatResponse(response=text_resp, action=action)
    except Exception as e:
        return ChatResponse(response=f"Hmm, I encountered a glitch. {str(e)}")
