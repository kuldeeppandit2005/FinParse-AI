import React, { useState } from "react";
import UploadPDF from "../components/UploadPDF";
import UploadCSV from "../components/UploadCSV";
import TransactionTable from "../components/TransactionTable";
import { processTransactions } from "../api/processTransactions";

export default function Home() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);

  const analyze = async () => {
    const selectedRows = selected.map((i) => rows[i]);
    const output = await processTransactions(selectedRows);
    setResult(output);
  };

  return (
    <div>
      <UploadPDF />
      <UploadCSV setRows={setRows} />

      {rows.length > 0 && (
        <>
          <TransactionTable
            rows={rows}
            selected={selected}
            setSelected={setSelected}
          />
          <button onClick={analyze}>Analyze Selected Transactions</button>
        </>
      )}

      {result && (
        <pre style={{ background: "#eee", padding: "20px" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
