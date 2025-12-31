import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

def list_models():
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        print("No API Key found")
        return

    try:
        client = genai.Client(api_key=api_key)
        print("Listing models...")
        for model in client.models.list():
            print(f"Model: {model.name}")
            
    except Exception as e:
        print(f"Error listing models: {e}")

if __name__ == "__main__":
    list_models()
