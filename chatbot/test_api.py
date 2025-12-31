import sys
import traceback

LOG_FILE = "chatbot/status.txt"

def log(msg):
    with open(LOG_FILE, "a", encoding='utf-8') as f:
        f.write(msg + "\n")

try:
    log("Starting test_api.py")
    import os
    log("Imported os")
    import google.generativeai as genai
    log("Imported genai")
    from dotenv import load_dotenv
    log("Imported dotenv")

    load_dotenv()
    log("Loaded dotenv")

    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        log("FAILURE: No API Key found")
    else:
        log(f"API Key found (length: {len(api_key)})")
        try:
            genai.configure(api_key=api_key)
            log("Configured genai")
            model = genai.GenerativeModel('gemini-pro')
            log("Created model")
            response = model.generate_content("Hello")
            log(f"SUCCESS: Generated response: {response.text}")
        except Exception as e:
            log(f"FAILURE during generation: {e}")
            log(traceback.format_exc())

except Exception as e:
    with open(LOG_FILE, "a", encoding='utf-8') as f:
        f.write(f"CRITICAL FAILURE: {e}\n")
        f.write(traceback.format_exc())
