import { doPost, getRequestHeaders } from "src/api/api";
import { Procedure } from "types/Loa/Loa";

const MEMBER_SERVICE_API_URL = import.meta.env.VITE_MEMBER_SERVICE_API_URL;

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
    facilityCode: string;
    physicianCode: string;
    physicianName: string;
    physicianSpecialization: string;
    amount: number;
    coverageCode: string;
    planCode: string;
  }
  
  export interface LoaFileAttachment {
    filename: string;
    filepath: string;
  }
  
  export interface SubmitLoaRequest {
    dto: LoaRequestDTO;
    fileAttachment?: LoaFileAttachment[];
  }

  export interface LoaRequestResponse {
    status: {
      success: boolean;
      message: string;
    }
  }


  export const sendLoaRequest = async (
    request: SubmitLoaRequest
  ): Promise<LoaRequestResponse> => {
    const url = `${MEMBER_SERVICE_API_URL}/loa/request`;
    const headers = await getRequestHeaders();
  
    const response = await doPost({
      url,
      headers,
      data: { ...request }
    });
  
    return response.data as LoaRequestResponse;
  };

export const getProcedures = async (
  searchValue = "",
  limit = 40
): Promise<Procedure[]> => {
  const url = `${MEMBER_SERVICE_API_URL}/loa/find-procedure`;

  const headers = await getRequestHeaders();
  const data = { searchValue, limit };

  const response = await doPost({ url, headers, data });

  return response.data.data as Procedure[];
};
