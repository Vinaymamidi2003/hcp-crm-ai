from pydantic import BaseModel

class InteractionCreate(BaseModel):
    hcp_name: str
    interaction_type: str
    date: str
    topics: str
    materials: str
    sentiment: str
    followup: str


class InteractionResponse(InteractionCreate):
    id: int

    class Config:
        orm_mode = True