
from sqlalchemy import text
from database import engine

def fetch_notes(user_id):
    query = text("""
        SELECT id, title, content
        FROM notes
        WHERE user_id = :user_id
    """)

    with engine.connect() as connection:
        result = connection.execute(
            query,
            {"user_id": user_id}
        )

        notes = [
            dict(row._mapping)
            for row in result
        ]

    return notes
