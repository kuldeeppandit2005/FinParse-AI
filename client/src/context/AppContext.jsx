import React, { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext();

export function AppProvider({ children }) {
  // Wizard step state (1 → 5)
  const [currentStep, setCurrentStep] = useState(1);

  // Uploaded transactions
  const [rows, setRows] = useState([]);

  // Selected rows (indices)
  const [selected, setSelected] = useState([]);

  // AI analysis result
  const [result, setResult] = useState(null);

  // Skipping PDF upload
  const [hasCSVAlready, setHasCSVAlready] = useState(false);

  return (
    <AppContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        rows,
        setRows,
        selected,
        setSelected,
        result,
        setResult,
        hasCSVAlready,
        setHasCSVAlready,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
