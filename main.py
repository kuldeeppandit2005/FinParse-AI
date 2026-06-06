from langchain_core.runnables.config import RunnableConfig

from fastapi import FastAPI, UploadFile, File, Body
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
import tempfile
from extraction_from_pdfs.store_transactions import process_pdf
from fastapi.responses import FileResponse
from finalize import read_transactions_from_csv, Transaction, run_pipeline, save_record_to_db, get_statistics, api_1_payee_llm, api_2_payee_llm_langsearch, api_3_given_payee_llm, api_4_given_payee_llm_langsearch
from typing import List, Dict
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------
# GLOBAL STORE
# -----------------------
# stores processed transactions after /process-selected
processed_output_global: List[Dict] = []
# stores CSV transactions for stats
csv_transactions_global: List[Transaction] = []


@app.post("/extract-pdf")
async def extract_pdf(pdf: UploadFile = File(...)):
    uploads_dir = "uploads"
    os.makedirs(uploads_dir, exist_ok=True)
    pdf_path = os.path.join(uploads_dir, pdf.filename)

    with open(pdf_path, "wb") as buffer:
        shutil.copyfileobj(pdf.file, buffer)

    output_dir = "output"
    os.makedirs(output_dir, exist_ok=True)

    base_name = os.path.splitext(pdf.filename)[0]
    csv_path = f"{output_dir}/transactions_{base_name}.csv"

    process_pdf(pdf_path, csv_path)

    return FileResponse(
        path=csv_path,
        filename="transactions.csv",
        media_type="text/csv"
    )


@app.post("/upload-csv")
async def upload_csv(file: UploadFile = File(...)):
    global csv_transactions_global
    with tempfile.NamedTemporaryFile(delete=False, suffix=".csv") as tmp:
        tmp.write(await file.read())
        temp_path = tmp.name

    transactions = read_transactions_from_csv(temp_path)
    csv_transactions_global = transactions  # store CSV transactions globally
    return {
        "status": "success",
        "transactions": [t.dict() for t in transactions]
    }


@app.post("/process-selected")
async def process_selected(selected: List[dict]):
    global processed_output_global
    output_list = []

    for trx_dict in selected:
        trx = Transaction(**trx_dict)
        pipeline_out = run_pipeline(trx.transaction)
        save_record_to_db(trx, pipeline_out)

        output_list.append({
            "transaction": trx.transaction,
            "pipeline_output": pipeline_out,
        })

    processed_output_global = output_list  # store processed output globally

    return {
        "status": "success",
        "processed": len(output_list),
        "details": output_list
    }


@app.get("/statistics")
async def statistics():
    if not processed_output_global:
        return {"status": "error", "message": "No processed transactions yet."}

    stats = get_statistics(processed_output_global, csv_transactions_global)
    return {
        "status": "success",
        "statistics": stats
    }


@app.post("/payee-llm")
async def payee_llm_route(transaction_text: str = Body(..., embed=False)):
    return api_1_payee_llm(transaction_text)


@app.post("/payee-llm-langsearch")
async def payee_llm_langsearch_route(transaction_text: str = Body(..., embed=False)):
    return api_2_payee_llm_langsearch(transaction_text)


@app.post("/given-payee-llm")
async def given_payee_llm_route(payee_name: str = Body(..., embed=False)):
    return api_3_given_payee_llm(payee_name)


@app.post("/given-payee-llm-langsearch")
async def given_payee_llm_langsearch_route(payee_name: str = Body(..., embed=False)):
    return api_4_given_payee_llm_langsearch(payee_name)
