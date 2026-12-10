
from search_service import search_notes
from llm_service import generate_answer


def ask_question(user_id, question):

    # Step 1: Search relevant notes
    results = search_notes(
        user_id=user_id,
        question=question,
        top_k=3
    )

    if not results:
        return {
            "question": question,
            "answer": "I couldn't find relevant information in your saved notes."
        }

    # Step 2: Prepare context
    context = "\n\n".join(
        result["chunk"] for result in results
    )

    # Step 3: Generate answer using Gemini
    answer = generate_answer(
        question=question,
        context=context
    )

    return {
        "question": question,
        "answer": answer,
        "sources": [
            result["metadata"] for result in results
        ]
    }
