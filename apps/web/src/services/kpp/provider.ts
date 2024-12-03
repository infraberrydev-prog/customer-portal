import { doPost, getRequestHeaders } from "../../api/api";
import { iResponseProviders } from "../../types/Global/provider";

const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export const getProviders = async ({
  searchValue,
}: {
  searchValue?: string;
}) => {
  const data = {
    searchValue: searchValue,
    pageNumber: 1,
    displayPerPage: 100,
    sortBy: "provider_id",
    orderBy: "asc",
  };
  const url = `${USER_API_URL}/kpp/get-provider`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data as iResponseProviders;
};
