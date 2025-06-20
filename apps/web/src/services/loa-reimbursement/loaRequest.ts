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
    }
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
    const headers = await getRequestHeaders();
    
    const formData = new FormData();
    
    // Append DTO data
    Object.entries(request.dto).forEach(([key, value]) => {
      formData.append(`dto[${key}]`, value.toString());
    });
    
    // Append files if they exist
    if (request.fileAttachment && request.fileAttachment.length > 0) {
      request.fileAttachment.forEach(attachment => {
        attachment.file.forEach(file => {
          formData.append('files', file);
        });
      });
    }
  
    const response = await doPost({
      url,
      headers: headers,
      data: formData as unknown as Record<string, unknown>
    }) as { data: LoaRequestResponse };
  
    return response.data;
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
