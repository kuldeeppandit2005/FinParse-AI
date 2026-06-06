import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadPDF } from "../api/uploadPdf";
import Button from "./../components/Button";
import { AppContext } from "../context/AppContext";

export default function Step1UploadPDF() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setCurrentStep } = useContext(AppContext);

  useEffect(() => {
    setCurrentStep(1);
  }, [setCurrentStep]);

  const handleExtract = async () => {
    if (!file) return alert("Please select a PDF.");

    try {
      setLoading(true);
      const csvBlob = await uploadPDF(file);

      // Download CSV
      const url = window.URL.createObjectURL(csvBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "transactions.csv";
      a.click();

      navigate("/step-2"); // continue flow
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Error extracting CSV.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full bg-white border rounded-xl p-10 shadow-sm">
      {/* Step Title */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-8">
        Step 1 — Upload Bank Statement (PDF)
      </h2>

      {/* Centered Upload Section */}
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <p className="mb-5 text-base text-gray-600 text-center">
          Upload your bank statement PDF. We'll extract transactions for you.
        </p>

        {/* File input */}
        <input
          type="file"
          accept="application/pdf"
          className="mb-6 block"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <div className="flex gap-4">
          <Button variant="primary" disabled={loading} onClick={handleExtract}>
            {loading ? "Extracting..." : "Extract & Next"}
          </Button>

          <Button
            variant="outline"
            disabled={loading}
            onClick={() => navigate("/step-2")}
          >
            Skip
          </Button>
        </div>
      </div>
    </div>
  );
}
