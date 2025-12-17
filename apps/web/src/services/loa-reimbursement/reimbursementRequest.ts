import { doPost, getRequestHeaders } from "src/api/api";
import { iApiResponse } from "types/Global/global";
import { ReimbursementTypeResponse } from "types/Reimbursement/Reimbursement";

const API_URL = import.meta.env.VITE_CMS_API_URL;
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

export interface DocumentWithS3Url {
  name: string;
  size: number;
  type: string;
  url: string;
  base64?: string;
}

export interface Bank {
  id: number;
  bank_name: string;
}

export interface BankDetailsResponse {
  success: boolean;
  message: string;
  data: {
    accountHolder: string;
    bankName: string;
    accountNumber: string;
  };
}
export interface SaveBankDetailsRequest {
  memberId: string;
  accountHolder: string;
  bankName: string;
  accountNumber: string;
}

export interface RequiredDocs {
  listOfDocs: string[];
  subtype: string;
}

export interface ReimbursementRequiredDocuments {
  coverage: string;
  requiredDocs: RequiredDocs[];
}

export interface SubmitReimbursementBEFile {
  filename: string;
  filepath: string;
}

export interface SubmitReimbursementBERequest {
  requestorExternalId: string;
  requestorName: string;
  patientExternalId: string;
  patientName: string;
  planCode: string;
  planDescription: string;
  hmoCardNumber: string;
  accountType: string;
  mobileNumber: string;
  email: string;
  coverage: string;
  policyNumber: string;
  payorCode: string;
  payorName: string;
  files: SubmitReimbursementBEFile[];
}

export interface SubmitReimbursementBEResponse {
  success: boolean;
  message: string;
  reimbursementId: string;
}

export interface viewReimbursementResponse {
  claimType: string;
  accountType: string;
  status: string;
  dateOfRequest: string;
  remarks: string;
  dateUpdated: string;
  reimbursementExternalId: string;
  currencyCode: string;
  amount: string;
  currencyCodeForeign: string;
  amountForeign: string;
  principalDependentInfo: {
    requestor: {
      name: string;
      accountType: string;
    };
    memberInformation: {
      firstName: string;
      middleName: string;
      lastName: string;
      suffix: string;
      gender: string;
      dateOfBirth: string;
    };
    cardInformation: {
      policyNumber: string;
      cardNumber: string;
      plan: {
        code: string;
        description: string;
        addOn: string;
      };
      accountType: string;
      principalAccount: string;
      mobileNumber: string;
      emailAddress: string;
    };
  };
  bankInfo: {
    accountHolder: string;
    bankName: string;
    accountNumber: string;
  };
  attachments: Array<{
    fileName: string;
    filePath: string;
  }>;
}

export const sendReimbursementRequest = async ({
  from,
  subject,
  html,
  firstName,
  middleName,
  lastName,
  suffix,
  gender,
  birthDate,
  policyNumber,
  cardNumber,
  plan,
  accountType,
  mobileNumber,
  emailAddress,
  bankName,
  accountNumber,
  accountName,
  principalAccount,
  reimbursementType,
  documents,
  reimbursementId,
}: {
  from: string;
  subject: string;
  html: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string | null;
  gender: string;
  birthDate: string;
  policyNumber: string;
  cardNumber: string;
  plan: {
    code: string;
    description: string;
    addOn: string;
  };
  accountType: string;
  mobileNumber: string;
  emailAddress: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  principalAccount?: string | null;
  reimbursementType: string;
  documents?: Array<DocumentWithS3Url>;
  reimbursementId: string;
}) => {
  const data = {
    from,
    subject,
    html,
    firstName,
    middleName,
    lastName,
    suffix,
    gender,
    birthDate,
    policyNumber,
    cardNumber,
    plan,
    accountType,
    mobileNumber,
    emailAddress,
    bankName,
    accountNumber,
    accountName,
    principalAccount,
    reimbursementType,
    documents: documents?.map((doc) => ({
      name: doc.name,
      size: doc.size,
      type: doc.type,
      url: doc.url,
      content: doc.base64, // Map base64 to content
    })),
    reimbursementId,
  };

  const url = `${API_URL}/api/reimbursement`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return response;
};

export const getBanks = async (searchValue: string): Promise<Bank[]> => {
  const data = {
    searchValue, // send query to backend
  };

  const url = `${USER_API_URL}/reimbursement/get-bank`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return response.data as Bank[];
};

export const getBankDetailsByExternalId = async (
  externalId: string
): Promise<BankDetailsResponse> => {
  const url = `${USER_API_URL}/reimbursement/get-bank-info`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const data = { externalId };

  const response = await doPost({ url, headers, data });

  return response.data as BankDetailsResponse;
};

export const saveBankDetails = async (
  bankDetails: SaveBankDetailsRequest
): Promise<void> => {
  const url = `${USER_API_URL}/reimbursement/edit-bank-info`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");

  await doPost({
    url,
    headers,
    data: bankDetails as unknown as Record<string, unknown>,
  });
};

export const submitReimbursementBERequest = async (
  data: SubmitReimbursementBERequest
): Promise<SubmitReimbursementBEResponse> => {
  const url = `${USER_API_URL}/reimbursement/submit-reimbursement-request`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");

  const response = await doPost({
    url,
    headers,
    data: data as unknown as Record<string, unknown>,
  });

  return response.data as SubmitReimbursementBEResponse;
};

export const viewReimbursementDetails = async ({
  reimbursementId,
}: {
  reimbursementId: string;
}) => {
  const data = {
    reimbursementId,
  };
  const url = `${USER_API_URL}/reimbursement/get-reimbursement-full-details`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({
    url,
    headers,
    data,
  });

  const apiData = response.data as iApiResponse<viewReimbursementResponse>;
  return apiData.data;
};

export const getReimbursementRequestTypes = async (
  externalId?: string
): Promise<ReimbursementTypeResponse[]> => {
  if (!externalId) throw new Error("Missing externalId");

  const url = `${USER_API_URL}/reimbursement/get-reimbursement-request-type`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const data = { externalId };

  const response = await doPost({ url, headers, data });

  return response.data as ReimbursementTypeResponse[];
};

export const getReimbursementRequiredDocs = async ({
  coverage,
  payorName,
}: {
  coverage: string;
  payorName: string;
}): Promise<ReimbursementRequiredDocuments> => {
  const url = `${USER_API_URL}/reimbursement/get-required-docs`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const data = { coverage, payorName };

  const response = await doPost({ url, headers, data });

  return response.data as ReimbursementRequiredDocuments;
};
