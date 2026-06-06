import React, { useState } from "react";
import { uploadCSV } from "../api/uploadCsv";

export default function UploadCSV({ setRows }) {
  const [file, setFile] = useState(null);
  const handleUpload = async () => {
    if (!file) return alert("Select CSV");
    const data = await uploadCSV(file);
    setRows(data.transactions);
  };
  return (
    <div>
      <h3>Upload Transactions CSV</h3>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload}>Load Transactions</button>
    </div>
  );
}
