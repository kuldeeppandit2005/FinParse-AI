from pydantic import BaseModel
from typing import Optional, Dict, Any


class TransactionDetail(BaseModel):
    payee_name: str
    is_merchant: bool
    merchant_summary: Optional[str] = None
    merchant_category: Optional[Dict[str, Any]] = None
    merchant_websites: Optional[Dict[str, Any]] = None


class PipelineState(BaseModel):
    transaction_text: str
    payee_name: Optional[str] = None
    is_merchant: Optional[bool] = None
    merchant_summary: Optional[str] = None
    merchant_category: Optional[str] = None
    merchant_websites: Optional[list] = None
    output: Optional[Dict[str, Any]] = None
