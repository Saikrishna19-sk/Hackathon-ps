from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
import random

router = APIRouter(prefix="/quiz", tags=["Diagnostic Quiz"])


class QuizRequest(BaseModel):
    topics: list[str] = Field(min_length=1, max_length=20)


QUESTION_BANK = {
    "computer networks": [
        {
            "question": "What is a computer network?",
            "options": [
                "A group of interconnected computers",
                "A programming language",
                "A computer operating system",
                "A storage device"
            ],
            "answer": "A group of interconnected computers",
            "explanation": "A computer network connects devices so they can communicate and share resources."
        }
    ],
    "network topologies": [
        {
            "question": "Which topology connects all devices to a central hub or switch?",
            "options": ["Bus", "Ring", "Star", "Mesh"],
            "answer": "Star",
            "explanation": "In a star topology, every device connects to a central device."
        }
    ],
    "osi model": [
        {
            "question": "How many layers are present in the OSI model?",
            "options": ["4", "5", "6", "7"],
            "answer": "7",
            "explanation": "The OSI model has seven layers."
        }
    ],
    "tcp/ip protocol": [
        {
            "question": "Which protocol provides reliable, connection-oriented data delivery?",
            "options": ["UDP", "TCP", "IP", "ARP"],
            "answer": "TCP",
            "explanation": "TCP provides reliable, ordered delivery using acknowledgements and retransmission."
        }
    ]
}


@router.post("/generate")
def generate_quiz(request: QuizRequest):
    questions = []

    for topic in request.topics:
        key = topic.strip().casefold()
        bank = QUESTION_BANK.get(key)

        if bank:
            question = random.choice(bank)
            questions.append({"topic": topic, **question})

    if not questions:
        raise HTTPException(
            status_code=404,
            detail="No questions are available for the supplied topics yet."
        )

    return {
        "total_questions": len(questions),
        "questions": questions
    }


class QuizAnswer(BaseModel):
    topic: str
    answer: str


class QuizSubmission(BaseModel):
    answers: list[QuizAnswer] = Field(min_length=1)


@router.post("/submit")
def submit_quiz(submission: QuizSubmission):
    results = []

    for item in submission.answers:
        topic_key = item.topic.strip().casefold()
        bank = QUESTION_BANK.get(topic_key)

        if not bank:
            continue

        question = bank[0]
        correct = item.answer.strip().casefold() == question["answer"].casefold()

        results.append({
            "topic": item.topic,
            "correct": correct,
            "correct_answer": question["answer"],
            "explanation": question["explanation"]
        })

    if not results:
        raise HTTPException(status_code=400, detail="No valid answers were submitted.")

    score = sum(result["correct"] for result in results)

    return {
        "total_questions": len(results),
        "correct_answers": score,
        "score_percentage": round(score / len(results) * 100, 2),
        "results": results
    }
