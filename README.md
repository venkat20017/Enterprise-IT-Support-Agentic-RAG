# Nova Technologies — Enterprise IT Support Agentic RAG Copilot

An end-to-end **Agentic Retrieval-Augmented Generation (RAG)** application that helps Nova Technologies employees find answers to internal IT support and company policy questions. The application uses **LangGraph** to coordinate retrieval and decision-making, **Google Gemini** for language generation and embeddings, **Pinecone** for vector storage, **FastAPI** for the backend, and a lightweight **HTML/CSS/JavaScript** interface.

> **Project note:** Nova Technologies is a fictional company. The knowledge base and its policies are sample data created for this project and are not real corporate policies.

---

![alt text](image.png)

## 1. Business Problem

### Customer

**Nova Technologies**, a fictional enterprise with multiple departments and an internal IT support team.

### Problem

Employees need quick, reliable answers to questions about IT services and company processes, such as:

- Password resets, MFA and account access
- VPN, network and connectivity issues
- Hardware and software support
- Access requests for department applications
- Onboarding, transfers and offboarding
- IT security and data-handling practices
- Incident priorities, SLAs and escalation paths

Without a central assistant, employees may spend time searching through internal documents or raising repetitive support tickets. A general-purpose chatbot may also provide answers that are not supported by company policy.

### Business Goal

Build an IT Support Copilot that:

1. Searches Nova's internal knowledge base first.
2. Retrieves relevant document chunks from Pinecone.
3. Evaluates whether the retrieved evidence is sufficient to answer the question.
4. Uses external web search when internal evidence is insufficient, where appropriate.
5. Rewrites a query and retries retrieval when the initial evidence is weak.
6. Generates answers grounded in the available evidence.
7. Exposes the workflow trace and source information for transparency and debugging.
8. Allows authorized users to upload additional knowledge-base documents.

---

## 2. Why This Is an Agentic RAG Project

A basic RAG application usually follows this pattern:

```text
User Question
     ↓
Retrieve Relevant Chunks
     ↓
Generate Answer
```

This project adds decision-making around retrieval and answer generation:

```text
User Question
     ↓
Route Question
     ↓
Retrieve from Nova's Private Knowledge Base
     ↓
Grade Retrieved Evidence
     ├── Sufficient → Generate Answer from Private KB
     │
     └── Insufficient
             ↓
        External Search (when appropriate)
             ↓
        Grade Web Evidence
             ├── Sufficient → Generate Answer from Web Evidence
             └── Insufficient → Rewrite Query / Retry or Return Insufficient Evidence
```

The workflow is coordinated using **LangGraph**. Its state and conditional edges determine which step runs next. This makes the application agentic: it does more than retrieve documents and pass them directly to an LLM.

---

## 3. Architecture

```text
                   Employee
                      │
                      ▼
             HTML / CSS / JavaScript
                      │
                 POST /api/chat
                      │
                      ▼
                   FastAPI
                      │
                      ▼
                  LangGraph
                      │
              Route the question
                      │
                      ▼
           Retrieve from Pinecone KB
                      │
                      ▼
             Grade retrieved evidence
                 ┌────┴────┐
                 │         │
              Sufficient  Insufficient
                 │         │
                 ▼         ▼
           Gemini LLM   Tavily Web Search
                 │         │
                 │    Grade web evidence
                 │         │
                 └────┬────┘
                      ▼
              Grounded final answer
                      │
                      ▼
               Response to user
```

### Document ingestion flow

```text
PDF / TXT / MD / DOCX
          ↓
     Load document
          ↓
     Split into chunks
          ↓
 Gemini embedding model
          ↓
  Store vectors in Pinecone
          ↓
  Retrieve during chat
```

---

## 4. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Agent orchestration | LangGraph | Stateful workflow, routing and conditional decisions |
| LLM | Google Gemini | Question routing, evidence grading, query rewriting and answer generation |
| Embeddings | Google Gemini Embeddings | Convert document chunks and user queries into vectors |
| Vector database | Pinecone | Store and retrieve embedded knowledge-base chunks |
| External search | Tavily | Web-search fallback when internal evidence is insufficient |
| Backend API | FastAPI | Expose chat, health and document-ingestion endpoints |
| Document processing | LangChain document loaders | Load PDF, TXT, Markdown and DOCX files |
| Text splitting | RecursiveCharacterTextSplitter | Split documents into overlapping chunks |
| Frontend | HTML, CSS and JavaScript | Employee-facing chat interface |
| Dependency management | uv | Manage Python dependencies and the project environment |

---

## 5. Project Structure

The following is a representative structure for the application. Adjust filenames in this section if your local implementation differs.

```text
Enterprise-IT-Support-Agentic-RAG/
│
├── app/
│   ├── api/
│   │   └── routes.py              # API routes, including chat and ingestion
│   │
│   ├── core/
│   │   └── config.py              # Application and environment settings
│   │
│   ├── rag/
│   │   ├── state.py               # LangGraph state and structured decisions
│   │   ├── vectorstore.py         # Gemini embeddings and Pinecone integration
│   │   └── workflow.py            # Agentic RAG workflow
│   │
│   ├── services/
│   │   └── ingestion.py           # Document loading and chunking
│   │
│   └── main.py                    # FastAPI application
│
├── data/
│   └── sample_kb/                 # Nova Technologies sample knowledge base
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── templates/
│   └── index.html
│
├── tests/                         # Application tests
├── uploads/                       # Uploaded documents (if used by the app)
├── .env.example                   # Environment variable template
├── .gitignore
├── pyproject.toml                 # uv project and dependency configuration
├── uv.lock                        # Locked dependency versions
├── run.py                         # Application entry point, if used
└── README.md
```

---

## 6. Getting Started

### Prerequisites

- Python 3.11 or a Python version supported by the project's dependencies
- [uv](https://docs.astral.sh/uv/)
- A Google AI Studio API key for Gemini
- A Pinecone account and API key
- A Tavily API key if the web-search fallback is enabled

### Step 1 — Clone the repository

```bash
git clone <your-repository-url>
cd Enterprise-IT-Support-Agentic-RAG
```

### Step 2 — Install dependencies with uv

If the repository contains `pyproject.toml` and `uv.lock`, run:

```bash
uv sync
```

This creates or updates the project environment and installs the dependencies declared in the project configuration.

Run Python commands through the project environment with `uv run`, for example:

```bash
uv run python --version
```

If you are adding a dependency, use:

```bash
uv add <package-name>
```

For a development dependency:

```bash
uv add --dev <package-name>
```

### Step 3 — Configure environment variables

Create a `.env` file in the project root. Add the variables your `app/core/config.py` settings class reads. A typical configuration for this project looks like:

```env
# Google Gemini
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_configured_gemini_model
EMBEDDING_MODEL=gemini-embedding-2

# Pinecone
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX_NAME=nova-it-support
PINECONE_NAMESPACE=nova-knowledge-base

# Tavily web search (if enabled)
TAVILY_API_KEY=your_tavily_api_key

# Application / ingestion security
ADMIN_API_KEY=replace_with_a_secure_value

# Retrieval configuration
TOP_K=4
```

**Important:** Environment variable names must match the names and aliases defined in your own `app/core/config.py`. For example, if your settings class maps `gemini_api_key` from `GOOGLE_API_KEY` instead of `GEMINI_API_KEY`, use the name expected by that settings class. Likewise, set `GEMINI_MODEL` only if your configuration defines it.

Never commit your real `.env` file or API keys. Add `.env` to `.gitignore` and use `.env.example` with placeholder values for documentation.

### Step 4 — Add the Nova Technologies knowledge base

Place the sample internal IT support documents in the directory used by your ingestion script or upload them through the application's authorized document-upload endpoint.

Supported file types in the current ingestion service:

- `.pdf`
- `.txt`
- `.md`
- `.docx`

The ingestion service loads the file and splits its content into chunks. The vector-store service then generates Gemini embeddings and inserts the vectors and metadata into the configured Pinecone index and namespace.

If you have a sample-ingestion script, run it using its actual filename, for example:

```bash
uv run python ingest_sample_kb.py
```

If that script is not present in your repository, use the document-upload endpoint or the ingestion entry point implemented in your application instead.

### Step 5 — Run the application

If `run.py` is your application entry point:

```bash
uv run python run.py
```

Alternatively, if you start the FastAPI app directly with Uvicorn, use the module path configured in your project. For example:

```bash
uv run uvicorn app.main:app --reload
```

Open the local URL printed by the server. Common local development addresses are:

- Application: `http://127.0.0.1:8000`
- FastAPI documentation: `http://127.0.0.1:8000/docs`

These addresses assume the application is running on port `8000`.

---

## 7. Testing the Knowledge Base

Use questions grounded in the Nova Technologies sample documents to check retrieval and answer generation.

### Example A — Password and account support

**Question:** How can an employee reset their corporate password?

Expected behaviour: The system should retrieve the relevant password-reset instructions from Nova's private knowledge base and answer using that evidence.

### Example B — VPN troubleshooting

**Question:** What should I check if I cannot connect to the company VPN?

Expected behaviour: The system should retrieve the VPN troubleshooting guidance. It should not need a web search if the internal document contains sufficient instructions.

### Example C — Access request and approvals

**Question:** What approvals are required before an employee can get access to a department application?

Expected behaviour: The answer should reflect the access approval matrix and least-privilege requirements in the internal documents.

### Example D — Incident priority and SLA

**Question:** Several employees cannot access a critical business application. How should IT classify and handle this incident?

Expected behaviour: The system should use the incident-priority definitions, response targets and escalation guidance in the Nova knowledge base. It should not invent an SLA that is absent from the source.

### Example E — Information not present in the knowledge base

**Question:** What is Nova Technologies' annual employee salary increment policy?

Expected behaviour: If the uploaded documents do not specify this policy, the assistant should say that the available knowledge base does not contain the information. It should not fabricate a company policy. Depending on the workflow's configuration, it may attempt an external search, but public web results must not be presented as Nova's internal policy.

### Example F — General conversation

**Question:** Hello!

Expected behaviour: The router should handle a greeting directly rather than unnecessarily querying Pinecone.

---

## 8. Document Ingestion

The document ingestion flow is intended to make new internal knowledge available without manually editing the application code for every document.

```text
Upload document
      ↓
Validate file type
      ↓
Load document content
      ↓
Split into text chunks
      ↓
Generate Gemini embeddings
      ↓
Upsert vectors and metadata to Pinecone
      ↓
Verify stored vector count
      ↓
Retrieve the new content during chat
```

The current ingestion loader supports PDF, TXT, Markdown and DOCX files. Chunking is performed using `RecursiveCharacterTextSplitter` with a configured chunk size and overlap.

### Verify Pinecone storage

Creating an index does not automatically insert embeddings. After ingestion, check the vector count:

```python
from pinecone import Pinecone
from app.core.config import get_settings

settings = get_settings()
pc = Pinecone(api_key=settings.pinecone_api_key)
index = pc.Index(settings.pinecone_index_name)

stats = index.describe_index_stats()
print("Total vectors:", stats.total_vector_count)
print("Namespaces:", stats.namespaces)
```

Confirm that the namespace and vector count match the ingestion you performed. If the count is zero, check that document chunks were passed to `PineconeVectorStore.add_documents()` and that embedding generation and the upsert completed without errors.

---

## 9. API Endpoints

The exact request and response schemas are defined by the FastAPI routes in this repository. The following describes the intended endpoint responsibilities; check `/docs` for the live schemas.

### `GET /api/health`

Checks whether the API is running.

### `POST /api/chat`

Accepts an employee question and returns the generated answer together with workflow and source information, where provided by the implementation.

Example request:

1. What are the main responsibilities of Nova's IT Support Department?
2. Which applications does the Engineering department use?
3. What is the process for resetting an employee's corporate password?
4. How can an employee request access to Salesforce?
5. What are the different data classification levels used by Nova?
6. What steps should an employee follow if their VPN is not connecting?

```json
{
  "question": "How do I reset my company password?"
}
```

### `POST /api/ingest`

Accepts a supported document for ingestion. If the endpoint is protected, provide the configured admin key using the header expected by the API implementation (for example, `X-Admin-Key`).

---

## 10. Security and Responsible Answers

- Keep Gemini, Pinecone and Tavily API keys in environment variables; never hardcode them.
- Do not commit `.env` or other files containing credentials.
- Protect document-ingestion endpoints with an admin credential.
- Restrict access to the Pinecone index and namespace to authorized application credentials.
- Treat uploaded company documents as internal data and apply appropriate access controls.
- Prefer private knowledge-base evidence for internal company policies.
- Clearly distinguish public web information from Nova's internal policies.
- If the available evidence does not support an answer, return an uncertainty or insufficient-evidence response rather than inventing details.

---

## 11. Current Project Scope and Future Improvements

Possible next improvements include:

- Automated tests for document loading, chunking, retrieval and workflow routing
- Evaluation datasets for retrieval relevance and answer faithfulness
- Monitoring for ingestion failures, embedding errors and Pinecone upsert results
- Better source citations and document metadata in chat responses
- Authentication and role-based access control for employees and administrators
- Deployment with Docker and a production hosting platform
- Observability for latency, token usage, retrieval quality and external-search usage

These are potential improvements; only describe them as implemented once they are present in the codebase.

---

## 12. Disclaimer

Nova Technologies is a fictional company created for this portfolio project. The sample IT support knowledge base, workflows and policies are illustrative and must not be treated as real legal, HR, security or corporate policy.
