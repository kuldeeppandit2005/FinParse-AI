import React, { useState } from "react";
import { uploadPDF } from "../api/uploadPdf";
export default function UploadPDF() {
  const [file, setFile] = useState(null);
  const handleUpload = async () => {
    if (!file) return alert("Select a PDF");
    const csvBlob = await uploadPDF(file);

    const url = window.URL.createObjectURL(csvBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };
  return (
    <div>
      <h3>Upload Bank Statement PDF</h3>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload}>Extract CSV</button>
    </div>
  );
}
