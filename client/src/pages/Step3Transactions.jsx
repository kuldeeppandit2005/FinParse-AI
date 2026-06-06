// import React, { useContext, useEffect } from "react";
// import { AppContext } from "../context/AppContext";
// import TransactionTable from "../components/TransactionTable";
// import { useNavigate } from "react-router-dom";
// import Button from "./../components/Button";

// export default function Step3Transactions() {
//   const { rows, selected, setSelected } = useContext(AppContext);
//   const navigate = useNavigate();

//   const { setCurrentStep } = useContext(AppContext);

//   useEffect(() => {
//     setCurrentStep(3);
//   }, [setCurrentStep]);

//   return (
//     <div>
//       <h2 className="text-xl font-semibold mb-4">Step 3 — Transactions</h2>

//       <div className="mb-4">
//         <TransactionTable
//           rows={rows}
//           selected={selected}
//           setSelected={setSelected}
//         />
//       </div>

//       <div className="flex gap-3">
//         <Button variant="outline" onClick={() => navigate("/step-2")}>
//           Back
//         </Button>
//         <Button
//           variant="primary"
//           onClick={() => navigate("/step-4")}
//           disabled={selected.length === 0}
//         >
//           Proceed to Analyze
//         </Button>
//       </div>
//     </div>
//   );
// }

import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import TransactionTable from "../components/TransactionTable";
import { useNavigate } from "react-router-dom";
import Button from "./../components/Button";
import { processTransactions } from "../api/processTransactions";

export default function Step3Transactions() {
  const { rows, selected, setSelected, setResult, setCurrentStep } =
    useContext(AppContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCurrentStep(3);
  }, [setCurrentStep]);

  const onProceedAnalyze = async () => {
    if (selected.length === 0) return;

    try {
      setLoading(true);

      const selectedRows = selected.map((i) => rows[i]);

      // 🔥 Run analysis here
      const output = await processTransactions(selectedRows);

      // Store globally
      setResult(output);

      // Move to step 4
      navigate("/step-4");
    } catch (err) {
      console.error(err);
      alert("Error analyzing transactions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Step 3 — Transactions</h2>

      <div className="mb-4">
        <TransactionTable
          rows={rows}
          selected={selected}
          setSelected={setSelected}
        />
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => navigate("/step-2")}>
          Back
        </Button>

        <Button
          variant="primary"
          onClick={onProceedAnalyze}
          disabled={selected.length === 0 || loading}
        >
          {loading ? "Analyzing..." : "Proceed to Analyze"}
        </Button>
      </div>
    </div>
  );
}
