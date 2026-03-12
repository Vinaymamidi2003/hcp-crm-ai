from sqlalchemy.orm import Session
import models, schemas

def create_interaction(db: Session, interaction: schemas.InteractionCreate):

    db_interaction = models.Interaction(
        hcp_name=interaction.hcp_name,
        interaction_type=interaction.interaction_type,
        date=interaction.date,
        topics=interaction.topics,
        materials=interaction.materials,
        sentiment=interaction.sentiment,
        followup=interaction.followup
    )

    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)

    return db_interaction


def get_interactions(db: Session):
    return db.query(models.Interaction).all()


def update_interaction(db: Session, id: int, data):

    interaction = db.query(models.Interaction).filter(
        models.Interaction.id == id
    ).first()

    for key, value in data.items():
        setattr(interaction, key, value)

    db.commit()
    return interaction