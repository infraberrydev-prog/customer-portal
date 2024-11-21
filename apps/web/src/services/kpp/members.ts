import axios from "axios";

const API_URL = import.meta.env.VITE_APP_URL;

interface iParams {
  searchValue: string;
}
interface iMemberDependentProps {
  params: iParams;
}

export const getMemberDependents = async ({
  params,
}: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyMemberDependents.json`);
  return response.data;
};

export const getMemberEncounters = async ({
  params,
}: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyMemberEncounters.json`);
  return response.data;
};
