import axios from "axios";

const API_URL = import.meta.env.VITE_APP_URL;

interface iParams {
  searchValue: string;
}
interface iHealtCreditProps {
  params: iParams;
}

export const getData = async () => {
  const response = await axios.get(`${API_URL}/dummyData.json`);
  return response.data;
};


export const getHealthCredits = async ({ params }: iHealtCreditProps) => {
  console.info(params)
  const response = await axios.get(`${API_URL}/dummyHealthCredits.json`);
  return response.data;
};

export const getHrTransaction = async ({ params }: iHealtCreditProps) => {
  console.info(params)
  const response = await axios.get(`${API_URL}/dummyHrTransaction.json`);
  return response.data;
};

export const getJob = async () => {
  const response = await axios.get(`${API_URL}/dummyJob.json`);
  return response.data;
};

export const getDisbursement = async () => {
  const response = await axios.get(`${API_URL}/dummyDisbursement.json`);
  return response.data;
};
