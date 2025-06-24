import dayjs from "dayjs";
import { doPost, getRequestHeaders } from "src/api/api";
import { iLoaListResponse, LoaDetailsResponse, Procedure, Hospital } from "types/Loa/Loa";
const USER_API_URL = import.meta.env.VITE_MEMBER_SERVICE_API_URL;

const MEDIFLEX_USER_API = import.meta.env.VITE_USER_API_URL;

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

export const getHospitalList = async ({
  searchValue,
  pageNumber,
  displayPerPage, 
}:{
  searchValue: string,
  pageNumber: number,
  displayPerPage: number, 
}) => {
  const data = { 
    searchValue,
    pageNumber,
    displayPerPage,
  };

  const url = `${USER_API_URL}/loa/get-facilities`;
  const headers = await getRequestHeaders();
  const response = await doPost({ url, headers, data });

  return response.data.data as Hospital[];
}

export const getLoaList = async ({
  externalId,
  searchValue = "",
  status = [],
  claimType = [],
  pageNumber = 1,
  displayPerPage = 10,
  orderBy = "desc",
  dateFrom = "1900-01-01",
  dateTo = dayjs().format("YYYY-MM-DD"),
}: {
  externalId: string;
  searchValue?: string;
  status?: string[];
  claimType?: string[];
  pageNumber?: number;
  displayPerPage?: number;
  orderBy?: string;
  dateFrom?: string;
  dateTo?: string;
}) => {
  const data = {
    externalId,
    searchValue,
    status,
    claimType,
    pageNumber,
    displayPerPage,
    orderBy,
    dateFrom,
    dateTo,
  };
  const url = `${MEDIFLEX_USER_API}/loa/get-loa-list`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });

  const apiData = response.data as iLoaListResponse;
  return apiData;
};


export const getViewLoaDetails = async ({
    requestorExternalId,
    loaId,
  }: {
    requestorExternalId: string;
    loaId: number;
  }): Promise<LoaDetailsResponse> => {
    const data = {
      requestorExternalId,
      loaId,
    };
    const url = `${MEDIFLEX_USER_API}/loa/view-loa-details`;
    const headers = await getRequestHeaders(true, "authUser", "authToken");
    const response = await doPost({
      url,
      headers,
      data,
    });
  
    return response.data as LoaDetailsResponse;
};