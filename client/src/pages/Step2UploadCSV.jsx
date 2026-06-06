// import React, { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import Button from "./../components/Button";

// export default function Step2UploadCSV() {
//   const { setRows } = useContext(AppContext);
//   const navigate = useNavigate();

//   const handleCSV = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     // placeholder: parse CSV in real app. We'll mock one row for demo
//     // Parsing to rows is up to your CSV parser (papaparse, etc)
//     setRows([
//       {
//         date: "05-11-2025",
//         amount: 193,
//         type: "DR",
//         balance: 42930.59,
//         transaction: "UPI/DR/...",
//       },
//     ]);
//   };

//   return (
//     <div>
//       <h2 className="text-xl font-semibold mb-4">
//         Step 2 — Upload Transactions CSV
//       </h2>

//       <div className="bg-white border rounded-xl p-6">
//         <input type="file" accept=".csv" onChange={handleCSV} />
//         <div className="mt-4 flex gap-3">
//           <Button variant="primary" onClick={() => navigate("/step-3")}>
//             Load Transactions
//           </Button>
//           <Button variant="outline" onClick={() => navigate("/step-1")}>
//             Back
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { uploadCSV } from "../api/uploadCsv";
import Button from "./../components/Button";

export default function Step2UploadCSV() {
  const navigate = useNavigate();
  const { setRows } = useContext(AppContext);

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const { setCurrentStep } = useContext(AppContext);

  useEffect(() => {
    setCurrentStep(2);
  }, [setCurrentStep]);

  const handleUploadCSV = async () => {
    if (!file) return alert("Please select a CSV");

    try {
      setLoading(true);

      // upload to backend
      const data = await uploadCSV(file);

      // save rows globally
      setRows(data.transactions);

      navigate("/step-3");
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Error loading CSV");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full bg-white border rounded-xl p-10 shadow-sm">
      {/* Step Title */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-8">
        Step 2 — Upload Transactions CSV
      </h2>

      {/* Centered Content */}
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <p className="mb-5 text-base text-gray-600 text-center">
          Upload your CSV file containing extracted transactions.
        </p>

        {/* CSV Input */}
        <input
          type="file"
          accept=".csv"
          className="mb-6 block"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <div className="flex gap-4">
          <Button
            variant="primary"
            disabled={loading}
            onClick={handleUploadCSV}
          >
            {loading ? "Loading..." : "Load Transactions"}
          </Button>

          <Button
            variant="outline"
            disabled={loading}
            onClick={() => navigate("/step-1")}
          >
            Back
          </Button>
        </div>
      </div>
    </div>
  );
}
