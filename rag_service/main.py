
from fastapi import FastAPI
from database import test_connection
from notes_service import fetch_notes
from chunking import split_text
from ingest_service import process_and_store_notes
from search_service import search_notes
from rag_service import ask_question
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Notes and Reminders RAG API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "RAG service is running!"}


@app.get("/test-db")
def test_db():
    connected = test_connection()

    if connected:
        return {"message": "MySQL connected successfully!"}

    return {"message": "MySQL connection failed!"}


@app.get("/notes/{user_id}")
def get_notes(user_id: int):
    notes = fetch_notes(user_id)
    return {"total_notes": len(notes), "notes": notes}


@app.get("/process-notes/{user_id}")
def process_notes(user_id: int):
    notes = fetch_notes(user_id)
    processed_notes = []

    for note in notes:
        text_content = (
            (note["title"] or "") + "\n" +
            (note["content"] or "")
        )

        chunks = split_text(text_content)

        processed_notes.append({
            "note_id": note["id"],
            "title": note["title"],
            "chunks": chunks
        })

    return {
        "total_notes": len(processed_notes),
        "processed_notes": processed_notes
    }


@app.post("/ingest-notes/{user_id}")
def ingest_notes(user_id: int):
    return process_and_store_notes(user_id)


@app.get("/search-notes/{user_id}")
def search_user_notes(
    user_id: int,
    question: str,
    top_k: int = 3
):
    results = search_notes(user_id, question, top_k)

    return {
        "question": question,
        "total_results": len(results),
        "results": results
    }


@app.get("/ask/{user_id}")
def ask_ai(user_id: int, question: str):
    return ask_question(user_id, question)
