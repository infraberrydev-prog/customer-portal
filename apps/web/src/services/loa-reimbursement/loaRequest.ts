import dayjs from "dayjs";
import { doPost, getRequestHeaders } from "src/api/api";
import { iApiResponse } from "types/Global/global";
import {
  iLoaListResponse,
  LoaDetailsResponse,
  Hospital,
  Specialization,
  Doctor,
  ProcedureResponse,
  CoverageRequest,
  Coverage,
  iAllMemberCoveragesResponse,
} from "types/Loa/Loa";
const USER_API_URL = import.meta.env.VITE_MEMBER_SERVICE_API_URL;

const MEMBER_SERVICE_API_URL = import.meta.env.VITE_MEMBER_SERVICE_API_URL;
const MEDIFLEX_USER_API = import.meta.env.VITE_USER_API_URL;

export interface LoaRequestDTO {
  requestType: string;
  policyNumber: string;
  externalMediflexId: string;
  requestorExternalId: string;
  procedureCode: string;
  procedureDescription: string;
  diagnosesCode: string;
  diagnosesDescription: string;
  chiefComplaint: string;
  facilityCode: number;
  physicianCode: string;
  physicianName: string;
  physicianSpecialization: string;
  amount: number;
  coverageCode: string;
  planCode: string;
  accountCode: string;
}

export interface LoaFileAttachment {
  file: File[];
}

export interface SubmitLoaRequest {
  dto: LoaRequestDTO;
  fileAttachment?: LoaFileAttachment[];
}

export interface LoaRequestResponse {
  status: {
    success: boolean;
    message: string;
  };
}

export interface DocumentReference {
  file_name: string;
  file_category?: string;
  file_url: string;
  file_size?: string;
  file_created?: string;
}

export interface UploadedSingleFile {
  id: string;
  name: string;
  size: number;
  file: File;
  progress: number;
}

export const sendLoaRequest = async (
  request: SubmitLoaRequest
): Promise<LoaRequestResponse> => {
  const url = `${MEMBER_SERVICE_API_URL}/loa/request`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");

  const formData = new FormData();

  formData.append("dto", JSON.stringify(request.dto));

  if (request.fileAttachment && request.fileAttachment.length > 0) {
    request.fileAttachment.forEach((attachment) => {
      attachment.file.forEach((file) => {
        formData.append("fileAttachments", file);
      });
    });
  }

  // Remove Content-Type header if present (let browser set it for FormData)
  if (headers["Content-Type"]) {
    delete headers["Content-Type"];
  }

  const response = (await doPost({
    url,
    headers: headers,
    data: formData,
  })) as { data: LoaRequestResponse };

  return response.data;
};

export const getProcedures = async (
  searchValue = "",
  displayPerPage = 10,
  pageNumber = 1
): Promise<ProcedureResponse> => {
  const url = `${MEMBER_SERVICE_API_URL}/loa/find-procedure`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");

  const response = await doPost({
    url,
    headers,
    data: { searchValue, displayPerPage, pageNumber },
  });

  return response.data;
};

export const getHospitalList = async ({
  searchValue,
}: // pageNumber,
// displayPerPage,
{
  searchValue: string;
  // pageNumber: number;
  // displayPerPage: number;
}) => {
  const data = {
    searchValue,
    // pageNumber,
    // displayPerPage,
  };

  const url = `${USER_API_URL}/loa/get-facilities`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return response.data.data as Hospital[];
};

export const getSpecializationList = async ({
  facilityCode,
  searchValue,
}: // pageNumber,
// displayPerPage,
{
  facilityCode: string;
  searchValue: string;
  // pageNumber: number,
  // displayPerPage: number,
}) => {
  const data = {
    facilityCode,
    searchValue,
    // pageNumber,
    // displayPerPage,
  };
  const url = `${MEDIFLEX_USER_API}/loa/get-specializations`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return response.data.data as Specialization[];
};

export const getDoctorList = async ({
  facilityCode,
  specialization,
  searchValue,
}: // pageNumber,
// displayPerPage,
{
  facilityCode: string;
  specialization: string;
  searchValue: string;
  // pageNumber: number,
  // displayPerPage: number,
}) => {
  const data = {
    facilityCode,
    specialization,
    searchValue,
    // pageNumber,
    // displayPerPage,
  };
  const url = `${USER_API_URL}/loa/get-physicians`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return response.data.data as Doctor[];
};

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
  requestedForId,
  loaId,
}: {
  requestedForId: string;
  loaId: number;
}): Promise<LoaDetailsResponse> => {
  const data = {
    requestedForId,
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

export const getCoverageData = async (
  payload: CoverageRequest
): Promise<Coverage[]> => {
  const url = `${MEDIFLEX_USER_API}/users/get-member-coverage`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const data = { ...payload };

  const response = await doPost({
    url,
    headers,
    data,
  });

  const apiData = response.data as iApiResponse<{ coverages: Coverage[] }>;
  return apiData.data.coverages;
};

export const getAllMemberCoverages = async ({
  externalId,
}: {
  externalId: string;
}): Promise<iAllMemberCoveragesResponse> => {
  const url = `${MEDIFLEX_USER_API}/users/get-all-member-coverages`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const data = { externalId };

  const response = await doPost({
    url,
    headers,
    data,
  });

  return response.data as iAllMemberCoveragesResponse;
};
