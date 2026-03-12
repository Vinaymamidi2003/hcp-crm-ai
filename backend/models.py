from sqlalchemy import Column, Integer, String, Date, Text
from database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    hcp_name = Column(String(100))
    interaction_type = Column(String(50))
    date = Column(String(50))
    topics = Column(Text)
    materials = Column(Text)
    sentiment = Column(String(50))
    followup = Column(Text)