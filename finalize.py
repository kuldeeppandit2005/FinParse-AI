from langchain_core.runnables.config import RunnableConfig
from langgraph_orchaestration.langgraph_orch import run_pipeline
import csv
import os
from pathlib import Path
from typing import List
from pymongo import MongoClient
from pydantic import BaseModel
from typing import Optional, List, Dict
import sys
sys.path.append(os.path.abspath(".."))


class Transaction(BaseModel):
    date: Optional[str]
    amount: Optional[float]
    type: Optional[str]
    balance: Optional[float]
    reference_number: Optional[str]
    category: Optional[str]
    transaction: str


class TransactionList(BaseModel):
    transactions: List[Transaction]


client = MongoClient("mongodb://localhost:27017/")
db = client["transactions_db"]
transactions_collection = db["transactions"]


def read_transactions_from_csv(csv_path: str) -> List[Transaction]:
    csv_file = Path(csv_path)
    if not csv_file.exists():
        raise FileNotFoundError(f"CSV file not found: {csv_path}")

    transactions = []

    with open(csv_path, mode='r', encoding="utf-8") as file:
        reader = csv.reader(file)

        for row in reader:
            parsed = {}
            for item in row:
                try:
                    key, value = eval(item)
                    parsed[key] = value
                except Exception:
                    pass

            try:
                trx = Transaction(
                    date=parsed.get("date"),
                    amount=float(parsed.get("amount")) if parsed.get(
                        "amount") else None,
                    type=parsed.get("type"),
                    balance=float(parsed.get("balance")) if parsed.get(
                        "balance") else None,
                    reference_number=parsed.get("reference_number"),
                    category=parsed.get("category"),
                    transaction=parsed.get("transaction")
                )
                transactions.append(trx)
            except Exception:
                pass

    return transactions


def save_record_to_db(csv_obj, pipeline_state):
    doc = {
        "date": csv_obj.date,
        "amount": csv_obj.amount,
        "credit/debit": csv_obj.type,
        "balance": csv_obj.balance,
        "reference_number": csv_obj.reference_number,
        "type": csv_obj.category,
        "transaction": csv_obj.transaction,
        "payee_name": pipeline_state.get("payee_name"),
        "is_merchant": pipeline_state.get("is_merchant"),
        "merchant_summary": pipeline_state.get("merchant_summary"),
        "merchant_websites": pipeline_state.get("category")
    }
    transactions_collection.insert_one(doc)


def process_and_run_pipeline(csv_path: str):
    transactions = read_transactions_from_csv(csv_path)
    for trx in transactions:
        pipeline_output = run_pipeline(trx.transaction)
        print(pipeline_output)
        save_record_to_db(trx, pipeline_output)


def get_statistics(processed_output: List[Dict], csv_transactions: List[Transaction]) -> Dict:
    # Create a lookup from transaction string to pipeline output
    pipeline_lookup = {item['transaction']: item['pipeline_output']
                       for item in processed_output}

    stats = {}

    for trx in csv_transactions:
        pipeline_out = pipeline_lookup.get(trx.transaction, {})

        # Get merchant_category as the category
        category = pipeline_out.get(
            "merchant_category", "Uncategorized") or "Uncategorized"
        amount = trx.amount or 0
        is_merchant = pipeline_out.get("is_merchant", False)

        # Determine if debit or credit
        # If amount > 0 and type contains 'DR', it's a debit (spent)
        # Else, it's credited (earned)
        trx_type = trx.type.upper() if trx.type else ""
        if amount > 0 and "DR" in trx_type:
            spent = amount
            earned = 0
        else:
            spent = 0
            earned = amount

        if category not in stats:
            stats[category] = {
                "total_transactions": 0,
                "merchant_transactions": 0,
                "non_merchant_transactions": 0,
                "total_spent": 0.0,
                "total_earned": 0.0
            }

        stats[category]["total_transactions"] += 1
        if is_merchant:
            stats[category]["merchant_transactions"] += 1
        else:
            stats[category]["non_merchant_transactions"] += 1

        stats[category]["total_spent"] += spent
        stats[category]["total_earned"] += earned

    return stats


def api_1_payee_llm(transaction_text: str):
    payee = extract_payee_name(transaction_text)
    summary = generate_merchant_summary(payee)
    return {
        "payee_name": payee,
        "merchant_summary": summary
    }


def api_2_payee_llm_langsearch(transaction_text: str):
    payee = extract_payee_name(transaction_text)
    summary = generate_merchant_summary(payee)
    if summary in (None, "", "No information found"):
        lang_summary, websites = get_merchant_information(payee)
        summary = lang_summary
    else:
        websites = []
    return {
        "payee_name": payee,
        "merchant_summary": summary,
        "merchant_websites": websites
    }


def api_3_given_payee_llm(payee_name: str):
    summary = generate_merchant_summary(payee_name)
    return {
        "payee_name": payee_name,
        "merchant_summary": summary
    }


def api_4_given_payee_llm_langsearch(payee_name: str):
    summary = generate_merchant_summary(payee_name)
    if summary in (None, "", "No information found"):
        lang_summary, websites = get_merchant_information(payee_name)
        summary = lang_summary
    else:
        websites = []
    return {
        "payee_name": payee_name,
        "merchant_summary": summary,
        "merchant_websites": websites
    }
