import chromadb

# Create a persistent ChromaDB client
client = chromadb.PersistentClient(path="./chroma_db")

# Create or access the notes collection
collection = client.get_or_create_collection(
    name="user_notes"
)


def store_embeddings(note_id, user_id, chunks, embeddings):
    ids = [
        f"user_{user_id}_note_{note_id}_chunk_{i}"
        for i in range(len(chunks))
    ]

    metadatas = [
        {
            "note_id": note_id,
            "user_id": user_id
        }
        for _ in chunks
    ]

    collection.upsert(
        ids=ids,
        documents=chunks,
        embeddings=embeddings.tolist(),
        metadatas=metadatas
    )

    return len(chunks)