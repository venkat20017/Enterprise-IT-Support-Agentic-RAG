from app.services.ingestion import load_file, chunk_document
from pathlib import Path

docs = load_file(Path("data\sample_kb\Company_it_handbook.md"))

chunck = chunk_document(docs)

print(len(chunck))