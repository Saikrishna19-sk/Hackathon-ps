
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.text_chunker import split_into_chunks
from app.services.topic_mapper import extract_topics

router = APIRouter(prefix="/topics", tags=["Topics"])


class TopicAnalysisRequest(BaseModel):
    text: str = Field(min_length=1, max_length=500000)


@router.post("/analyze")
def analyze_topics(request: TopicAnalysisRequest):
    text = request.text.strip()

    if not text:
        raise HTTPException(
            status_code=400,
            detail="Please provide study material text."
        )

    chunks = split_into_chunks(text)
    topics = extract_topics(text)

    return {
        "message": "Topic analysis completed",
        "total_chunks": len(chunks),
        "total_topics": len(topics),
        "topics": topics,
        "chunks": chunks
    }
