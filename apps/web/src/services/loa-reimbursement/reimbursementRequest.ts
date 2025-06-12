import axios from "axios";

const API_URL = import.meta.env.VITE_CMS_API_URL;
console.log("API_URL:", API_URL);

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
}) => {
  const response = await axios.post(
    `${API_URL}/api/loa-reimbursement/reimbursement/request`,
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
    }
  );

  return response;
};
