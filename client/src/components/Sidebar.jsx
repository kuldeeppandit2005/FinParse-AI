import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const steps = [
  { id: 1, label: "Upload Bank Statement", path: "/step-1" },
  { id: 2, label: "Upload CSV", path: "/step-2" },
  { id: 3, label: "Transactions", path: "/step-3" },
  { id: 4, label: "Analyze", path: "/step-4" },
  { id: 5, label: "Statistics", path: "/step-5" },
];

export default function Sidebar() {
  const { currentStep } = useContext(AppContext);

  const navigate = useNavigate();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-gray-700 mb-2">Workflow</h3>

      {steps.map((step) => {
        const isEnabled = step.id <= currentStep;

        return (
          <button
            key={step.id}
            disabled={!isEnabled}
            onClick={() => isEnabled && navigate(step.path)}
            className={`w-full text-left px-3 py-2 rounded-md text-sm transition
              ${
                isEnabled
                  ? "hover:bg-blue-50 text-gray-800"
                  : "opacity-40 cursor-not-allowed"
              }
              ${
                step.id === currentStep
                  ? "bg-blue-100 font-semibold text-blue-700"
                  : ""
              }
            `}
          >
            {step.id}. {step.label}
          </button>
        );
      })}
    </div>
  );
}
