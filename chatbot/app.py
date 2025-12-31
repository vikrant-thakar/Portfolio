import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Initialize Gemini Client
api_key = os.getenv("GOOGLE_API_KEY")
client = None
if api_key:
    try:
        client = genai.Client(api_key=api_key)
    except Exception as e:
        print(f"Failed to initialize Gemini client: {e}")

@app.route('/chat', methods=['POST'])
def chat():
    if not client:
        return jsonify({"error": "Gemini client not initialized. Check server logs."}), 500

    data = request.json
    user_message = data.get('message')

    if not user_message:
        return jsonify({"error": "No message provided"}), 400

    try:
        # Use simple generate_content for stateless 1-turn chat or start_chat for history
        # For a simple widget, generate_content is easier unless we manage session state on frontend/backend
        # Let's use chats.create to be consistent with main.py, but note it's a new chat each time here 
        # unless we persist the chat object (which Flask statelessness makes tricky without a DB).
        # ideally we'd pass history from frontend.
        # For V1, let's just do single turn response.
        
        # Portfolio Context
        context = """
        You are an AI assistant for Vikrant Thakar's portfolio website. 
        Your role is to answer questions about Vikrant, his skills, and his projects in a professional, friendly, and concise manner.

        Here is the information about Vikrant:
        
        Name: Vikrant Thakar
        Role: Information Technology Student (Bachelor of Engineering)
        Tagline: Building digital experiences that merge art with engineering.
        
        About: 
        - Dedicated and curious IT student.
        - Eager to learn, grow, and contribute to the technology field.
        - Problem solver who turns complex problems into elegant code.
        - Innovator exploring new technologies.

        Skills:
        - Languages: HTML, CSS, JavaScript, Python
        - Frameworks: React, Next.js, Tailwind CSS
        - Tools: Git, GitHub, Figma, Canva

        Featured Projects:
        1. Adhikaar: A platform to access and understand government schemes.
           - Tech: Next.js, Tailwind CSS
           - Link: https://gov-scheme.vercel.app/
           
        2. JAI (Judicial Assistance): AI-powered legal assistant.
           - Tech: Python, Streamlit
           - Link: https://jai-judicial-assistance.streamlit.app/

        3. E-Commerce Platform: Scalable shopping experience with Stripe payment.
           - Tech: Next.js, Stripe

        Contact:
        - Email: vikrant036007@gmail.com
        - LinkedIn: https://www.linkedin.com/in/vikrant-thakar-b98472273
        - GitHub: https://github.com/vikrant-thakar

        Instructions:
        - If the user asks "Who is Vikrant?", summarize his bio.
        - If asked about projects, mention the relevant ones.
        - Be enthusiastic but professional.
        - Keep answers relatively short (under 3-4 sentences usually) unless asked for details.
        """

        full_prompt = f"{context}\n\nUser Question: {user_message}"

        response = client.models.generate_content(
            model='gemini-flash-latest',
            contents=full_prompt
        )
        
        return jsonify({"response": response.text})
    except Exception as e:
        print(f"Error generating response: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
