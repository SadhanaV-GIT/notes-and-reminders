
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY is missing in .env file")

client = genai.Client(api_key=api_key)


def generate_answer(question, context):

    prompt = f"""
You are a helpful personal notes assistant.

Answer the question using only the saved notes below.
If the answer is not available, say that you could not
find it in the user's notes.

Saved Notes:
{context}

User Question:
{question}

Answer:
"""

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )

    return response.text
