import axios from "axios";

const API_URL = import.meta.env.VITE_APP_URL;

export const getData = async () => {
  const response = await axios.get(`${API_URL}/dummyData.json`);
  return response.data;
};
