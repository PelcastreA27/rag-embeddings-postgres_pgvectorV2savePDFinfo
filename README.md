## PDF Embeddings & RAG Search API

A backend project that converts PDFs or text into embeddings, stores them in PostgreSQL using pgvector, and allows semantic search using a Retrieval-Augmented Generation (RAG) approach with OpenAI GPT-4o-mini.

## Technologies

Node.js + TypeScript

Express.js for API routing

TypeORM for database management

PostgreSQL + pgvector for storing embeddings

OpenAI API for generating embeddings and responses

Multer for handling PDF uploads

pdf-parse for reading PDF content

## Features

PDF Upload & Embedding Generation

Upload PDFs via API.

Split PDF into chunks.

Generate embeddings for each chunk using OpenAI.

Save embeddings and content in PostgreSQL.

Semantic Search Endpoint (/ask)

Input a question.

Generate embedding for the question.

Retrieve the most relevant PDF chunks from database using pgvector.

Pass chunks to GPT-4o-mini to generate a natural language response.

## Project Structure
src/
│
├─ controllers/       # API controllers
├─ services/          # Business logic (PDF processing, embeddings)
├─ routes/            # API routes
├─ config/            # DB and OpenAI configurations
├─ entity/            # TypeORM entities (Documents, Users, etc.)
└─ index.ts           # App entry point

## Installation
git clone https://github.com/PelcastreA27/rag-embeddings-postgres_pgvectorV2savePDFinfo.git
cd project-folder
npm install


## Create a .env file:

DATABASE_URL=postgres://user:password@localhost:5432/yourdb
OPENAI_API_KEY=your_openai_api_key
PORT=3000


## Run database migrations:

npm run typeorm migration:run


## Start the server:

npm run dev

## API Endpoints
Upload PDF & Generate Embeddings
POST /api/pdf/upload
Form-data:
  - file: PDF file

## Ask a Question
POST /api/ask
Body (JSON):
{
  "question": "What is the working schedule?"
}


Response:

{
  "answer": "The working schedule is Monday to Friday from 8:00 AM to 5:00 PM."
}

## Notes

Each PDF is split into chunks to improve semantic search accuracy.

Embeddings are stored in PostgreSQL using pgvector.

The /ask endpoint performs a RAG workflow:

1.-Generates embedding for the question.

2.-Finds top relevant chunks using cosine similarity.

3.-Sends chunks as context to GPT-4o-mini to generate a response.

## Future Improvements

Add user authentication.

Support multiple file types (TXT, DOCX).

Caching frequent queries to reduce API costs.

Pagination and filtering for PDF content retrieval.

## Author
Developed with ❤️ by Anselmo Pelcastre Passionate about backend development, data, and currently an apprentice in AI integration.

