from langchain_core.runnables.config import RunnableConfig
from langgraph.graph import StateGraph, END
from typing_extensions import TypedDict
import pandas as pd
from .models import TransactionList
from .extract_transactions import extract_transactions_using_llm
from .docling_extraction_of_tabular_transaction import extract_transaction_from_pdf
import re
import os
import json
import json5


class PipelineState(TypedDict):
    pdf_path: str
    raw_text: str
    parsed_transactions: TransactionList
    csv_path: str


def extract_json_from_llm_output(text: str):
    fenced = re.search(r"```json(.*?)```", text, re.DOTALL)
    if fenced:
        raw = fenced.group(1).strip()
    else:
        array = re.search(r"\[\s*{.*}\s*\]", text, re.DOTALL)
        if not array:
            raise ValueError("No JSON array found in LLM output")
        raw = array.group(0)

    fixed = (
        raw.replace("\n", "")
           .replace("\t", "")
           .replace(",}", "}")
           .replace(",]", "]")
           .replace("“", '"')
           .replace("”", '"')
           .replace("‘", "'")
           .replace("’", "'")
    )

    try:
        return json.loads(fixed)
    except:
        return json5.loads(fixed)


def extract_text_from_pdf(state: PipelineState):
    state["raw_text"] = extract_transaction_from_pdf(state["pdf_path"])
    return state


def extract_transactions_with_llm(state: PipelineState):
    raw_output = extract_transactions_using_llm(state["raw_text"])
    json_list = extract_json_from_llm_output(raw_output)
    state["parsed_transactions"] = TransactionList(transactions=json_list)
    return state


def save_transactions_to_csv(state: PipelineState):
    if not state["parsed_transactions"]:
        return state
    df = pd.DataFrame(state["parsed_transactions"].transactions)
    df.to_csv(state["csv_path"], index=False)
    return state


def build_pipeline():
    workflow = StateGraph(PipelineState)
    workflow.add_node("extract_text", extract_text_from_pdf)
    workflow.add_node("extract_llm", extract_transactions_with_llm)
    workflow.add_node("save_csv", save_transactions_to_csv)
    workflow.set_entry_point("extract_text")
    workflow.add_edge("extract_text", "extract_llm")
    workflow.add_edge("extract_llm", "save_csv")
    workflow.add_edge("save_csv", END)
    return workflow.compile()


def process_pdf(pdf_path: str, csv_path: str):
    pipeline = build_pipeline()
    initial_state = {
        "pdf_path": pdf_path,
        "raw_text": "",
        "parsed_transactions": None,
        "csv_path": csv_path
    }
    pipeline.invoke(initial_state)
