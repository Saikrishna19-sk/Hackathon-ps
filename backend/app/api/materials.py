
import os
import uuid
from pathlib import Path

import fitz
from fastapi import APIRouter, File, HTTPException, UploadFile

router = APIRouter(prefix="/materials", tags=["Materials"])

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {".pdf", ".txt"}
MAX_FILE_SIZE = 15 * 1024 * 1024  # 15 MB


@router.post("/upload")
async def upload_material(file: UploadFile = File(...)):
    extension = Path(file.filename or "").suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and TXT files are supported."
        )

    content = await file.read()

    if not content:
        raise HTTPException(status_code=400, detail="The file is empty.")

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="File size must not exceed 15 MB."
        )

    file_id = str(uuid.uuid4())
    saved_path = UPLOAD_DIR / f"{file_id}{extension}"

    try:
        if extension == ".pdf":
            with fitz.open(stream=content, filetype="pdf") as document:
                extracted_text = "\n".join(
                    page.get_text() for page in document
                )
        else:
            extracted_text = content.decode("utf-8-sig")

        if not extracted_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in this file."
            )

        saved_path.write_bytes(content)

        return {
            "message": "Material uploaded successfully",
            "file_id": file_id,
            "filename": file.filename,
            "characters_extracted": len(extracted_text),
            "extracted_text": extracted_text
        }

    except HTTPException:
        raise
    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Could not process this file: {str(error)}"
        )
    finally:
        await file.close()
