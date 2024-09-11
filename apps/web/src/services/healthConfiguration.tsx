import axios from "axios";

const API_URL = import.meta.env.VITE_APP_URL;

interface iParams {
  searchValue: string;
}
interface iHealthConfiguration {
  params: iParams;
}

export const getData = async ({ params }: iHealthConfiguration) => {
  console.info(params)
  const response = await axios.get(`${API_URL}/dummyHealthConfig.json`);
  return response.data;
};
