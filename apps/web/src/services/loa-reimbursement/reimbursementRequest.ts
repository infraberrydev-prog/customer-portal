import axios from "axios";

const API_URL = import.meta.env.VITE_CMS_API_URL;
console.log("API_URL:", API_URL);

interface DocumentWithS3Url {
  name: string;
  size: number;
  type: string;
  url: string;
  base64?: string;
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
  planType,
  accountType,
  mobileNumber,
  emailAddress,
  bankName,
  accountNumber,
  accountName,
  principalAccount,
  reimbursementType,
  documents,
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
  planType: string;
  accountType: string;
  mobileNumber: string;
  emailAddress: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  principalAccount?: string | null;
  reimbursementType: string;
  documents?: Array<DocumentWithS3Url>;
}) => {
  const response = await axios.post(
    `${API_URL}/api/reimbursement`,
    {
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
      planType,
      accountType,
      mobileNumber,
      emailAddress,
      bankName,
      accountNumber,
      accountName,
      principalAccount,
      reimbursementType,
      documents: documents?.map(doc => ({
        name: doc.name,
        size: doc.size,
        type: doc.type,
        url: doc.url,
        content: doc.base64  // Map base64 to content
      }))
    }
  );

  return response;
};
