from langchain_core.runnables.config import RunnableConfig
import requests
from bs4 import BeautifulSoup
from groq import Groq
import os
import json
from langgraph_orchaestration.model import TransactionDetail
from dotenv import load_dotenv
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
LANGSEARCH_API_KEY = os.getenv("LANGSEARCH_API_KEY")
client = Groq(
    api_key=GROQ_API_KEY)


MERCHANT_INFO_PROMPT = """
You will be given text extracted from the top 3 search results for a business/merchant.

Rules:
- Summarize the business information in 2-3 lines.
- Only use the provided information from the websites.
- No hallucination. If something is not present, ignore it.
- Focus only on: business type, services, industry, domain.

Return strictly in JSON:
{
  "merchant_summary": "<string>"
}
"""


def get_meta_description(url):
    try:
        headers = {"User-Agent": "Mozilla/5.0"}
        resp = requests.get(url, headers=headers, timeout=5)
        if resp.status_code != 200:
            return None
        soup = BeautifulSoup(resp.text, "html.parser")
        tag = soup.find("meta", attrs={"name": "description"})
        if tag and tag.get("content"):
            return tag["content"]
        return None
    except:
        return None


def search_langsearch(query: str, count: int = 3):
    url = "https://api.langsearch.com/v1/web-search"
    headers = {
        "Authorization": f"Bearer {LANGSEARCH_API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "query": query,
        "count": count,
        "summary": True,
        "freshness": "noLimit",
    }
    resp = requests.post(url, headers=headers, json=payload)
    data = resp.json()
    return data.get("SearchData", {}).get("webPages", {}).get("value", [])


def collect_descriptions(search_results):
    collected = []
    for item in search_results[:3]:
        url = item.get("url")
        text = None
        if url:
            meta = get_meta_description(url)
            if meta:
                text = meta
        if not text and item.get("summary"):
            text = item["summary"]
        if not text and item.get("snippet"):
            text = item["snippet"]
        if not text:
            text = ""
        collected.append(text)
    return collected


def summarize_with_llm(text_blocks):
    combined = "\n\n".join(text_blocks)
    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        temperature=0,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": MERCHANT_INFO_PROMPT},
            {"role": "user", "content": combined},
        ],
    )
    parsed = json.loads(response.choices[0].message.content)
    return parsed.get("merchant_summary", "No information available")


def get_merchant_information(payee_name: str):
    results = search_langsearch(payee_name)

    if not results:
        merchant_summary = "No information available"
        merchant_websites = []
        return [merchant_summary, merchant_websites]

    merchant_websites = [r.get("url") for r in results[:3]]
    descriptions = collect_descriptions(results)
    summary = summarize_with_llm(descriptions)
    merchant_summary = summary

    return [merchant_summary, merchant_websites]
