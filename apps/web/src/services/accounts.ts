import axios from "axios";

const API_URL = import.meta.env.VITE_APP_URL;

interface iParams {
  searchValue: string;
}
interface iHealtCreditProps {
  params: iParams;
}

export const getData = async ({ params }: iHealtCreditProps) => {
  console.info(params)
  const response = await axios.get(`${API_URL}/dummyAccounts.json`);
  return response.data;
};
