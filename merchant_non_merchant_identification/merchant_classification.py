from groq import Groq
import json
from langgraph_orchaestration.model import TransactionDetail
import os
from dotenv import load_dotenv
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
client = Groq(
    api_key=GROQ_API_KEY)

MERCHANT_PROMPT = """
You will be given a payee name extracted from a bank transaction.
Your task is to determine whether the payee is a merchant or non-merchant.
Definition:
- A merchant is a business entity, store, company, shop or service provider, or commercial brand.
- A non merchant is an individual person

Rules:
- Do NOT use imagination — classify only based on the name.
- If the name contains clear business indicators such as: Store, Shop, Kirana, Mart, Pvt, Ltd, LLP, Services, Traders, Enterprises, Medical, Hotel, Café, Restaurant, Travels, Mobile, Hardware, Stationery, etc → MERCHANT = true
- If the name appears to be a human person → MERCHANT = false
- If uncertain, return MERCHANT = false.
- Do NOT hallucinate expanded names.

Return strictly in JSON:
{
  "is_merchant": true/false
}
"""


def identify_merchant(payee_name: str):
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        temperature=0,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": MERCHANT_PROMPT},
            {"role": "user", "content": payee_name}
        ]
    )

    result = json.loads(response.choices[0].message.content)

    return result.get("is_merchant", False)
