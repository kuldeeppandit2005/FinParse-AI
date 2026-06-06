
from langchain_core.runnables.config import RunnableConfig
from langgraph.graph import StateGraph, END
from .model import PipelineState
from payee_name_extraction.extraction_of_payee_name import extract_payee_name
from merchant_non_merchant_identification.merchant_classification import identify_merchant
from merchant_information_extraction.information_extraction_using_llm import generate_merchant_summary
from merchant_information_extraction.information_extraction_using_langsearch import get_merchant_information
from categorization_of_merchants.categorization_using_llm import classify_merchant_category_groq


def extract_payee_node(state: PipelineState):
    payee = extract_payee_name(state.transaction_text)
    state.payee_name = payee
    return state


def classify_merchant_node(state: PipelineState):
    is_merch = identify_merchant(state.payee_name)
    state.is_merchant = is_merch
    return state


def llm_merchant_info_node(state: PipelineState):
    if state.is_merchant:
        summary = generate_merchant_summary(state.payee_name)
        state.merchant_summary = summary
    return state


def llm_search_info_node(state: PipelineState):
    if state.is_merchant and (state.merchant_summary is None or state.merchant_summary == "No information found"):
        info = get_merchant_information(state.payee_name)
        state.merchant_summary = info[0]
        state.merchant_websites = info[1]
    return state


def categorize_node(state: PipelineState):
    category = classify_merchant_category_groq(
        state.payee_name, state.merchant_summary)
    state.merchant_category = category
    return state


workflow = StateGraph(PipelineState)
workflow.add_node("extract_payee", extract_payee_node)
workflow.add_node("classify_merchant", classify_merchant_node)
workflow.add_node("llm_merchant_info", llm_merchant_info_node)
workflow.add_node("langsearch", llm_search_info_node)
workflow.add_node("categorize", categorize_node)

workflow.set_entry_point("extract_payee")
workflow.add_edge("extract_payee", "classify_merchant")
workflow.add_edge("classify_merchant", "llm_merchant_info")
workflow.add_edge("llm_merchant_info", "langsearch")
workflow.add_edge("langsearch", "categorize")
workflow.add_edge("categorize", END)

graph = workflow.compile()


def run_pipeline(transaction_text: str):
    state = PipelineState(transaction_text=transaction_text)
    final_state = graph.invoke(state)
    print(final_state)
    return final_state
