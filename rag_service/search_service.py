
from embedding import generate_embeddings
from vector_store import collection


def search_notes(user_id, question, top_k=3):

    # Check how many chunks belong to this user
    user_records = collection.get(
        where={"user_id": user_id},
        include=["metadatas"]
    )

    available_chunks = len(user_records["ids"])

    if available_chunks == 0:
        return []

    # Convert the question into an embedding
    question_embedding = generate_embeddings([question])

    # Search for the most relevant chunks
    results = collection.query(
        query_embeddings=question_embedding.tolist(),
        n_results=min(top_k, available_chunks),
        where={"user_id": user_id},
        include=["documents", "metadatas", "distances"]
    )

    search_results = []

    for i in range(len(results["ids"][0])):
        search_results.append({
            "chunk": results["documents"][0][i],
            "metadata": results["metadatas"][0][i],
            "distance": results["distances"][0][i]
        })

    return search_results
