from langchain_core.runnables.config import RunnableConfig
from groq import Groq
import json
import os
from langgraph_orchaestration.model import TransactionDetail
from dotenv import load_dotenv
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
client = Groq(
    api_key=GROQ_API_KEY)
MERCHANT_SUMMARY_PROMPT = """
You will be given merchant name , it might be incomplete or abbreviated.

Your task:
- Extract information about the merchant based on your knowledge base in 2-3 lines.
-Do not exaggerate or add hallucinated information.
-Output must be factual and strictly based on provided information.
-Keep it short , neutral , informative.
-If you dont have any information about the merchant , strictly return "No information found".
Return ONLY in JSON format:
{
"summary":"<two line merchant description>"
}
"""


def generate_merchant_summary(payee_name: str):
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        temperature=0,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": MERCHANT_SUMMARY_PROMPT},
            {"role": "user", "content": payee_name}
        ]
    )

    result = json.loads(response.choices[0].message.content)

    return result.get("summary", "No information available")
