// // import React from "react";
// // import AnalyzedTransactionsChart from "../ui/AnalyzedTransactionsChart";
// // import AnalyzedTransactionsTable from "../ui/AnalyzedTransactionsTable";

// // export default function AnalyzedSection({ analyzed }) {
// //   if (!analyzed || !analyzed.details) return null;

// //   const { details } = analyzed;

// //   return (
// //     <div className="space-y-10 p-6">
// //       <h2 className="text-xl font-semibold text-gray-800 mb-4">
// //         Transaction Categorization Overview
// //       </h2>
// //       <AnalyzedTransactionsChart details={details} />

// //       <h2 className="text-xl font-semibold text-gray-800 mt-10">
// //         Detailed Categorized Transactions
// //       </h2>
// //       <AnalyzedTransactionsTable details={details} />
// //     </div>
// //   );
// // }

// import React, { useContext, useEffect } from "react";
// import { AppContext } from "../context/AppContext";
// import { processTransactions } from "../api/processTransactions";
// import Button from "../components/Button";
// import { useNavigate } from "react-router-dom";

// export default function Step4Analytics() {
//   const { rows, selected, setResult } = useContext(AppContext);
//   const navigate = useNavigate();

//   const { setCurrentStep } = useContext(AppContext);

//   useEffect(() => {
//     setCurrentStep(4);
//   }, [setCurrentStep]);

//   const onAnalyze = async () => {
//     const selectedRows = selected.map((i) => rows[i]);
//     // call user API; placeholder here
//     const output = await processTransactions(selectedRows);
//     setResult(output);
//     navigate("/step-5", { replace: true });
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-semibold mb-4">
//         Step 4 — Analyze Transactions
//       </h2>

//       <div className="bg-white border rounded-xl p-6 mb-4">
//         <p className="text-sm text-gray-600">
//           Analyze selected transactions. This runs your pipeline and produces
//           categories & insights.
//         </p>

//         <div className="mt-4 flex gap-3">
//           <Button variant="outline" onClick={() => navigate("/step-3")}>
//             Back
//           </Button>
//           <Button variant="primary" onClick={onAnalyze}>
//             Analyze
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import AnalyzedTransactionsTable from "./../ui/AnalyzedTransactionsTable";
import AnalyzedTransactionsChart from "./../ui/AnalyzedTransactionsChart";

export default function Step4Analytics() {
  const { result, setCurrentStep } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentStep(4);
  }, [setCurrentStep]);

  if (!result) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Step 4 — Analyze Transactions
        </h2>

        <div className="bg-white border rounded-xl p-6">
          <p className="text-sm text-gray-600">
            No analysis found. Please go back and analyze again.
          </p>

          <div className="mt-4">
            <Button variant="primary" onClick={() => navigate("/step-3")}>
              Back to Step 3
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold mb-4">
        Step 4 — Analysis & Insights
      </h2>

      <div className="space-y-10 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Transaction Categorization Overview
        </h2>
        <AnalyzedTransactionsChart details={result.details} />
        <h2 className="text-xl font-semibold text-gray-800 mt-10">
          Detailed Categorized Transactions
        </h2>
        <AnalyzedTransactionsTable details={result.details} />
      </div>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" onClick={() => navigate("/step-3")}>
          Back
        </Button>
        <Button variant="primary" onClick={() => navigate("/step-5")}>
          Continue to Statistics
        </Button>
      </div>
    </div>
  );
}
