from crud import create_interaction, update_interaction
from sqlalchemy.orm import Session

# TOOL 1
def log_interaction(db: Session, data):
    return create_interaction(db, data)


# TOOL 2
def edit_interaction(db: Session, id, data):
    return update_interaction(db, id, data)


# TOOL 3
def summarize_interaction(text):
    return f"Summary: {text[:100]}"


# TOOL 4
def detect_sentiment(text):

    if "good" in text:
        return "Positive"

    if "bad" in text:
        return "Negative"

    return "Neutral"


# TOOL 5
def suggest_followup(text):

    return "Schedule follow-up meeting in 2 weeks"