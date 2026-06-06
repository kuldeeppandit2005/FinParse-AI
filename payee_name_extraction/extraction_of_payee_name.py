from groq import Groq
import json
from langgraph_orchaestration.model import TransactionDetail
import os
from dotenv import load_dotenv
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")


client = Groq(api_key=GROQ_API_KEY)

PAYEE_PROMPT = """
You will be given a bank transaction text 
Your task is to extract ONLY the payee name  

Definition :
- If money is SENT (debit), the person/entity receiving the money = PAYEE.
- If money is RECEIVED (credit), the person/entity who sent the money = PAYEE.

RULES:
- Extract payee name exactly as written.
- Do NOT hallucinate.
- Ignore amount, timestamps, bank names, account numbers, reference IDs.
- For UPI: name may appear after 'to', 'from', 'via', 'upi', 'vpa'.
- For POS/Card: merchant name is payee.
- For IMPS/NEFT/RTGS: counterparty name is payee.

Return ONLY JSON:
{
 "payee_name": "<string>"
}
"""


def extract_payee_name(transaction_text: str):
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        temperature=0,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": PAYEE_PROMPT},
            {"role": "user", "content": transaction_text}
        ]
    )

    result = json.loads(response.choices[0].message.content)
    return result.get("payee_name", None)
