import axios from "axios";

const API_URL = import.meta.env.VITE_CMS_API_URL;
console.log("API_URL:", API_URL);

export const sendReimbursementRequest = async ({
  from,
  subject,
  html,
}: {
  from: string;
  subject: string;
  html: string;
}) => {
  const response = await axios.post(`${API_URL}/api/reimbursement/request`, {
    from,
    subject,
    html,
  });

  return response;
};
