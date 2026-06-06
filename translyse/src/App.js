import React, { useState } from "react";
import UploadPDF from "../src/components/UploadPDF";
import UploadCSV from "../src/components/UploadCSV";
import Statistics from "./components/Statistics";
import TransactionTable from "../src/components/TransactionTable";
import { processTransactions } from "../src/api/processTransactions";

export default function Home() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);
  const [showStats, setShowStats] = useState(false);

  const analyze = async () => {
    const selectedRows = selected.map((i) => rows[i]);
    const output = await processTransactions(selectedRows);
    setResult(output);
  };

  const handleShowStats = () => {
    setShowStats(true);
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

      {/* Get Statistics Button */}
      <button
        onClick={handleShowStats}
        style={{ marginTop: "20px", padding: "10px" }}
      >
        Get Statistics
      </button>

      {/* Show Statistics Component Only When Button Is Clicked */}
      {showStats && <Statistics />}
    </div>
  );
}
