import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

def chat_loop():
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key or api_key == "YOUR_API_KEY_HERE":
        print("Error: GOOGLE_API_KEY not found in .env file.")
        print("Please add your API key to chatbot/.env")
        return

    try:
        client = genai.Client(api_key=api_key)
        chat = client.chats.create(model='gemini-flash-latest')
    except Exception as e:
        print(f"Error initializing Gemini: {e}")
        return

    print("Welcome to the Portfolio Chatbot! (Type 'exit' to quit)")
    print("-------------------------------------------------------")
    
    while True:
        user_input = input("You: ")
        
        if user_input.lower() in ['exit', 'quit']:
            print("Chatbot: Goodbye!")
            break
            
        try:
            response = chat.send_message(user_input)
            print(f"Chatbot: {response.text}")
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    chat_loop()
