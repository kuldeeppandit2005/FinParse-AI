import axios from "axios";
export const uploadPDF = async (file) => {
  const form = new FormData();
  form.append("pdf", file);
  const res = await axios.post("http://localhost:8000/extract-pdf", form, {
    responseType: "blob",
  });
  return res.data;
};
