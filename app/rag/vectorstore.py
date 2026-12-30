import time
from pinecone import Pinecone, ServerlessSpec
from google import genai
from langchain_pinecone import PineconeVectorStore
from app.core.config import get_settings
from langchain_google_genai import GoogleGenerativeAIEmbeddings

settings = get_settings()

_embedding = None
_vectorstore = None

EMBEDDING_DIMENSION = {
    "gemini-embedding-2":3072,
    "gemini-embedding-001":3072
}

def get_embedding_dimension(model_name:str |None = None)-> int:
    name = (model_name or settings.embedding_model or "").strip()
    if not name:
        return RuntimeError("Embedding Model is not Configured")
    normalized = name.lower()
    if normalized in EMBEDDING_DIMENSION:
        return EMBEDDING_DIMENSION[normalized]
    if "gemini-embedding-2" in normalized:
        return 3072
    if "gemini-embedding-001" in normalized:
        return 3072

    raise ValueError(f"Unsupported Embedding model {model_name or settings.embedding_model} for pinecone.")


def get_embeddings():
    global _embedding
    if _embedding is None:
        if settings.gemini_api_key is None:
            raise RuntimeError("GEMINI_API_KEY is missing")
        _embedding = GoogleGenerativeAIEmbeddings(
            model=settings.embedding_model,
            google_api_key=settings.gemini_api_key
         )
        return _embedding

#creating a pinecone index

def ensure_index():
    if not settings.pinecone_api_key:
        raise RuntimeError("PINECONE_API_KEY is missing!")
    desired_dimension = get_embedding_dimension()
    pc = Pinecone(api_key=settings.pinecone_api_key)
    name = [x["name"] for x in pc.list_indexes()]

    if settings.pinecone_index_name in name:
        index_info = pc.describe_index(settings.pinecone_index_name)
        current_dimension = getattr(index_info,"dimension",None)
        if current_dimension is None and isinstance(index_info,dict):
            current_dimension = index_info.get("dimension")

        if current_dimension is not None and current_dimension != desired_dimension:
            pc.delete_index(name=settings.pinecone_index_name)
            while settings.pinecone_index_name in [x["name"] for x in pc.list_indexes()]:
                time.sleep()

    if settings.pinecone_index_name not in [x["name"] for x in pc.list_indexes()]:
            pc.create_index(
                name = settings.pinecone_index_name,
                dimension=desired_dimension,
                metric="cosine",
                spec=ServerlessSpec(cloud="aws", region ="us-east-1"),
            )
            while not pc.describe_index(settings.pinecone_index_name).status["ready"]:
                time.sleep()

    return pc.Index(settings.pinecone_index_name)


def get_vectorstore():
    global _vectorstore
    if _vectorstore is None:
        index = ensure_index()
        _vectorstore = PineconeVectorStore(
            index=index,
            embedding=get_embeddings(),
            namespace=settings.pinecone_namespace
        )
        return _vectorstore


def get_retriever():
        return get_vectorstore().as_retriever(search_kwargs={"k":settings.top_k})


def add_documents(chunks):
        store = get_vectorstore()
        return store.add_documents(chunks)

