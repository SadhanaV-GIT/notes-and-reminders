\# Notes \& Reminders – AI-Powered Personal Organizer



A full-stack Notes and Reminders application that helps users organize their daily activities, manage notes and reminders, and retrieve information from their saved notes using an AI-powered Retrieval-Augmented Generation (RAG) system.



\## Features



\- \*\*User Authentication:\*\* User registration and login.

\- \*\*Notes Management:\*\* Create, view, update, and delete personal notes.

\- \*\*Reminders Management:\*\* Organize and manage reminders.

\- \*\*AI Assistant:\*\* Ask natural-language questions about saved notes.

\- \*\*Semantic Search:\*\* Retrieve relevant notes based on meaning rather than exact keyword matching.

\- \*\*Personalized Retrieval:\*\* Retrieve information associated with the user's notes.



\## Technology Stack



| Layer | Technologies |

|---|---|

| Frontend | React, Vite, JavaScript, Axios |

| Backend | Java 21, Spring Boot, Spring Data JPA |

| Database | MySQL |

| AI Service | Python, FastAPI |

| RAG Pipeline | Sentence Transformers, ChromaDB |

| Language Model | Google Gemini |

| Build Tool | Maven |



\## System Architecture



The application consists of three main services:



1\. \*\*React Frontend:\*\* Provides the user interface for authentication, notes, reminders, and the AI assistant.

2\. \*\*Spring Boot Backend:\*\* Handles authentication and CRUD operations for notes and reminders, with MySQL as the database.

3\. \*\*Python RAG Service:\*\* Retrieves relevant notes using embeddings and vector similarity search, then generates answers using Gemini.



\### RAG Workflow



1\. Retrieve saved notes from MySQL.

2\. Split note content into smaller chunks.

3\. Generate embeddings using Sentence Transformers (`all-MiniLM-L6-v2`).

4\. Store and search embeddings using ChromaDB.

5\. Retrieve relevant chunks for a user's question.

6\. Generate a contextual answer using Google Gemini.



\## Project Structure



```text

notes-and-reminders/

│

├── frontend/                  # React application

│   ├── src/

│   │   ├── pages/

│   │   ├── services/

│   │   └── components/

│   └── package.json

│

├── notesandremainderspp/      # Spring Boot backend

│   ├── src/main/java/

│   └── pom.xml

│

├── rag\_service/               # Python RAG service

│   ├── main.py

│   ├── database.py

│   ├── chunking.py

│   ├── embedding.py

│   ├── ingest\_service.py

│   ├── search\_service.py

│   ├── vector\_store.py

│   └── llm\_service.py

│

└── README.md

```



\## Getting Started



\### Prerequisites



\- Java 21

\- Node.js and npm

\- Python 3.10 or later

\- MySQL

\- Google Gemini API key



\### 1. Clone the Repository



```bash

git clone https://github.com/SadhanaV-GIT/notes-and-reminders.git

cd notes-and-reminders

```



\### 2. Configure the MySQL Database



Create a MySQL database:



```sql

CREATE DATABASE notes\_reminders;

```



Create `notesandremainderspp/src/main/resources/application.properties` and configure your database credentials:



```properties

spring.application.name=notesandremainderspp



spring.datasource.url=jdbc:mysql://localhost:3306/notes\_reminders

spring.datasource.username=${DB\_USERNAME}

spring.datasource.password=${DB\_PASSWORD}



spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true

spring.jpa.properties.hibernate.format\_sql=true

```



Set `DB\_USERNAME` and `DB\_PASSWORD` in your environment before starting the backend.



\### 3. Run the Spring Boot Backend



```bash

cd notesandremainderspp

```



On Windows:



```cmd

mvnw.cmd spring-boot:run

```



Backend runs at:



`http://localhost:8080`



\### 4. Run the React Frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Frontend runs at:



`http://localhost:5173`



\### 5. Configure and Run the Python RAG Service



Open another terminal:



```bash

cd rag\_service

python -m venv venv

```



Activate the virtual environment on Windows:



```cmd

venv\\Scripts\\activate

```



Install the required packages:



```bash

pip install fastapi uvicorn sqlalchemy pymysql python-dotenv sentence-transformers chromadb google-genai

```



Create a `.env` file inside `rag\_service`:



```env

DB\_USER=your\_mysql\_username

DB\_PASSWORD=your\_mysql\_password

DB\_HOST=localhost

DB\_PORT=3306

DB\_NAME=notes\_reminders

GEMINI\_API\_KEY=your\_gemini\_api\_key

```



Start the RAG service:



```bash

uvicorn main:app --reload --port 8001

```



RAG service runs at:



`http://localhost:8001`



\*\*Note:\*\* Keep your actual API keys and database passwords private. Never commit `.env` or files containing real credentials.



\## AI Assistant Example



Users can ask questions such as:



\- What are my daily goals?

\- What tasks have I written in my notes?

\- Summarize the important points from my saved notes.



The RAG pipeline retrieves relevant note content and uses it to generate contextual responses.



\## Future Enhancements



\- Automatic synchronization of updated and deleted notes with the vector database.

\- Improved authentication and authorization.

\- Reminder notifications.

\- Deployment using cloud infrastructure.

\- Enhanced AI-powered note summarization and search.



\## Author



\*\*Sadhana V.\*\*



GitHub: \[SadhanaV-GIT](https://github.com/SadhanaV-GIT)



