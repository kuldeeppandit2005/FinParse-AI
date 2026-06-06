
# Smart Narration Parser – Full Stack System

A complete end-to-end pipeline for parsing banking narration strings, detecting merchants, extracting payee names, processing PDFs, and categorizing merchants.  
This repository includes a Python FastAPI backend and a React + Vite frontend located inside the `client/` folder.

---

## 📁 Project Structure

```
root/
categorization_of_merchants/
extraction_from_pdfs/
finalization_and_storage_in_db/
langgraph_orchestration/
merchant_information_extraction/
merchant_non_merchant_identification/
payee_name_extraction/
translyse/
uploads/
output/
client/ # Frontend React App
main.py # FastAPI Entry Point
finalize.py
requirements.txt
.gitignore
```

---

## 🚀 Tech Stack

### Backend
- FastAPI
- Python 3.10+
- Uvicorn
- LangGraph
- PDF Processing Libraries
- Modular Extraction Pipelines

### Frontend
- React 19
- Vite
- TailwindCSS
- Axios
- React Router DOM
- Recharts
- Heroicons

---

## 🔧 Backend Setup

```
cd <project-root>
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at:  
[http://127.0.0.1:8000](http://127.0.0.1:8000)

Swagger docs:  
[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

## 🌐 Frontend Setup

```
cd client
npm install
npm run dev
```

Frontend runs at:  
http://localhost:5173

---

## 🔗 Connecting Frontend & Backend

```
axios.create({
  baseURL: "http://127.0.0.1:8000"
})
```

---

## 🧠 Processing Pipeline

- PDF Extraction
- Payee Name Extraction
- Merchant / Non-Merchant Identification
- Merchant Information Extraction
- Categorization of Merchants
- LangGraph Orchestration
- Finalization & Storage
- Output Generation

---

## 📦 Production Deployment

### Backend
- Uvicorn + Gunicorn
- AWS EC2 / ECS / Fargate
- S3 for PDF storage
- RDS for structured storage

### Frontend
- Vercel
- Netlify
- AWS CloudFront

---


## 📄 License

MIT License
