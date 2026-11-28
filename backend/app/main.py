from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.topics import router as topics_router
from app.api.quiz import router as quiz_router

app = FastAPI(
    title="GapFinder AI API",
    description="AI-powered learning gap diagnosis platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(topics_router)
app.include_router(quiz_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to GapFinder AI API",
        "status": "running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}
