import axios from "axios";

const API_URL = import.meta.env.VITE_APP_URL;

export const getData = async () => {
  const response = await axios.get(`${API_URL}/dummyData.json`);
  return response.data;
};

export const getHealthGoals = async () => {
  const response = await axios.get(`${API_URL}/dummyHealthGoals.json`);
  return response.data as {
    id: number;
    type: string;
    description: string;
  }[]; //todo: update this once API is ready;
};
