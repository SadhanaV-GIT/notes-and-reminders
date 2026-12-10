from notes_service import fetch_notes
from chunking import split_text
from embedding import generate_embeddings
from vector_store import store_embeddings


def process_and_store_notes(user_id):

    notes = fetch_notes(user_id)

    results = []

    for note in notes:

        text_content = (
            (note["title"] or "") + "\n" +
            (note["content"] or "")
        )

        if not text_content.strip():
            continue

        chunks = split_text(text_content)

        embeddings = generate_embeddings(chunks)

        stored_count = store_embeddings(
            note_id=note["id"],
            user_id=user_id,
            chunks=chunks,
            embeddings=embeddings
        )

        results.append({
            "note_id": note["id"],
            "title": note["title"],
            "chunks_stored": stored_count
        })

    return {
        "total_notes": len(notes),
        "processed_notes": results
    }