from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel

import models
import schemas
import crud
from database import engine, SessionLocal


# Create database tables
models.Base.metadata.create_all(bind=engine)


# Initialize FastAPI
app = FastAPI(title="AI CRM - HCP Interaction API")


# Enable CORS so React frontend can connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Database connection
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Root endpoint
@app.get("/")
def home():
    return {"message": "HCP CRM Backend Running Successfully"}


# Create interaction
@app.post("/interaction")
def create_interaction(
    data: schemas.InteractionCreate,
    db: Session = Depends(get_db)
):
    return crud.create_interaction(db, data)


# Get all interactions
@app.get("/interactions")
def get_all_interactions(db: Session = Depends(get_db)):
    return crud.get_interactions(db)


# Request model for AI chat
class ChatRequest(BaseModel):
    message: str


# AI assistant endpoint
@app.post("/ai/chat")
def ai_chat(request: ChatRequest):

    message = request.message

    # Simple AI logic (can replace with LangGraph later)
    return {
        "summary": f"Summary of interaction: {message}",
        "sentiment": "Positive",
        "followup": "Schedule follow-up meeting with the HCP"
    }