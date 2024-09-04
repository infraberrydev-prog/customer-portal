import axios from "axios";
import { iServicePayload } from "types/Global/Global";

const API_URL = import.meta.env.VITE_APP_URL;

export const getMerchantPartners = async ({ params }: iServicePayload) => {
  console.info(params);
  const response = await axios.get(`${API_URL}/dummyMerchantPartners.json`);
  return response.data as {
    id: number;
    name: string;
    category: string;
    logoUrl: string;
  }[];
};
