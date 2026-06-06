from groq import Groq
from dotenv import load_dotenv
import os
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
client = Groq(
    api_key=GROQ_API_KEY)
CATEGORIES = [
    "Food & Beverage",
    "Finance & Insurance",
    "Media & Events",
    "Agriculture & Farming",
    "Personal Care & Wellness",
    "Local Services",
    "Professional Services",
    "Gaming & Entertainment",
    "Healthcare",
    "Repair & Technical Services",
    "Religious & Non-Profit",
    "Education",
    "Real Estate & Construction",
    "Government & Utility Services",
    "Retail",
    "Travel & Transportation",
    "E-commerce & Online Sellers",
    "Manufacturing & Industrial",
    "TransferIn/Out"
]


def classify_merchant_category_groq(merchant_name: str, summary: str):
    prompt = f"""
You are an expert merchant classifier for financial transactions.

Classify the merchant into ONE of the following categories:
{chr(10).join([f"- {c}" for c in CATEGORIES])}

Rules:
- Output must be ONLY the category name from the list.
- If merchant clearly sells any product/service, choose the closest category.
- If merchant looks like an individual OR information is insufficient:
      → Return "TransferIn/Out".
- Do NOT create new categories.
- If unsure, choose "TransferIn/Out".

Input:
Merchant Name: {merchant_name}
Merchant Summary: {summary}

Output:
Only return the category name.

"""
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        temperature=0,
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content.strip()
