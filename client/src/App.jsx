// import React, { useState } from "react";
// import UploadPDF from "../src/components/UploadPDF";
// import UploadCSV from "../src/components/UploadCSV";
// import Statistics from "./pages/Statistics";
// import TransactionTable from "../src/components/TransactionTable";
// import { processTransactions } from "../src/api/processTransactions";
// import AnalyzedSection from "./pages/Analytics.jsx";

// export default function Home() {
//   const [rows, setRows] = useState([]);
//   const [selected, setSelected] = useState([]);
//   const [result, setResult] = useState(null);
//   const [showStats, setShowStats] = useState(false);

//   const analyze = async () => {
//     const selectedRows = selected.map((i) => rows[i]);
//     const output = await processTransactions(selectedRows);
//     setResult(output);
//   };

//   const handleShowStats = () => {
//     setShowStats(true);
//   };

//   return (
//     <div>
//       <UploadPDF />
//       <UploadCSV setRows={setRows} />

//       {rows.length > 0 && (
//         <>
//           <TransactionTable
//             rows={rows}
//             selected={selected}
//             setSelected={setSelected}
//           />
//           <button onClick={analyze}>Analyze Selected Transactions</button>
//         </>
//       )}

//       {result && <AnalyzedSection analyzed={result} />}

//       <button
//         onClick={handleShowStats}
//         style={{ marginTop: "20px", padding: "10px" }}
//       >
//         Get Statistics
//       </button>

//       {showStats && <Statistics />}
//     </div>
//   );
// }

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout";
import Step1UploadPDF from "./pages/Step1UploadPDF";
import Step2UploadCSV from "./pages/Step2UploadCSV";
import Step3Transactions from "./pages/Step3Transactions";
import Step4Analytics from "./pages/Step4Analytics.jsx";
import Step5Statistics from "./pages/Step5Statistics.jsx";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/step-1" replace />} />
            <Route path="/step-1" element={<Step1UploadPDF />} />
            <Route path="/step-2" element={<Step2UploadCSV />} />
            <Route path="/step-3" element={<Step3Transactions />} />
            <Route path="/step-4" element={<Step4Analytics />} />
            <Route path="/step-5" element={<Step5Statistics />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
