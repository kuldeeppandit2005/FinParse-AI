import axios from "axios";
export const uploadCSV = async (file) => {
  const form = new FormData();
  form.append("file", file);
  const res = await axios.post("http://localhost:8000/upload-csv", form);
  return res.data;
};
