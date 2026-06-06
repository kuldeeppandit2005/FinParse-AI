import axios from "axios";
export const processTransactions = async (selectedRows) => {
  const res = await axios.post(
    "http://localhost:8000/process-selected",
    selectedRows,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return res.data;
};
