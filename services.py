
from google import genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client()

MODEL_NAME = "gemini-3.5-flash-lite"


import time
from fastapi import HTTPException

def ask_gemini(prompt):
    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=prompt
            )

            return response.text

        except Exception as error:
            print(f"GEMINI ERROR (Attempt {attempt + 1}):", repr(error))

            if "503" in str(error) and attempt < 2:
                time.sleep(2)
                continue

            raise HTTPException(
                status_code=503,
                detail="AI service is temporarily unavailable. Please try again."
            )