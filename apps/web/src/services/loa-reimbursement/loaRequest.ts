import { doPost, getRequestHeaders } from "src/api/api";
import { Procedure } from "types/Loa/Loa";
const USER_API_URL = import.meta.env.VITE_MEMBER_SERVICE_API_URL;

export const getProcedures = async (
  searchValue = "",
  limit = 40
): Promise<Procedure[]> => {
  const url = `${USER_API_URL}/loa/find-procedure`;

  const headers = await getRequestHeaders();
  const data = { searchValue, limit };

  const response = await doPost({ url, headers, data });

  return response.data.data as Procedure[];
};
