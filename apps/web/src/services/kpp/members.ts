import axios from "axios";
import { doPost, getRequestHeaders } from "../../api/api";
import {
  iMultiplePolicyDataDependent,
  ViewKppInformation,
} from "../../types/User/users";
import { iApiResponse } from "types/Global/global";
// import { ResponseMetaData } from "../../types/Global/global";
// import { iCompanyMember } from "../../pages/InApp/MemberManagement/MemberTable/Columns";

const API_URL = import.meta.env.VITE_APP_URL;
const USER_API_URL = import.meta.env.VITE_USER_API_URL;

interface iParams {
  searchValue: string;
}
interface iMemberDependentProps {
  params: iParams;
}

// static data for HR
/*const konsulta = {
  beneficiary_id: 57,
  philhealth_id: "09-191919191-9",
  membership_type: "MEMBER",
  registration_type: "NEW",
  member_previous_provider: "",
  member_previous_provider_name: "",
  member_previous_provider_location_name: "",
  member_first_choice_provider: "311636",
  member_first_choice_provider_name: "FORTMED MEDICAL CLINICS - MAKATI, INC.",
  member_first_choice_provider_location_name: "Marikina City",
  member_second_choice_provider: "",
  member_second_choice_provider_name: "",
  member_second_choice_provider_location_name: "",
  dependent: [
    {
      dependent_id: 33,
      first_name: "tutoy",
      middle_name: "",
      lastname: "lue",
      suffix: "",
      dependent_type: "MINOR",
      status: "PENDING",
      dateRegistered: "2025-01-15T06:28:46.708Z",
      dependent_previous_provider: "",
      dependent_previous_provider_name: "",
      dependent_previous_provider_location_name: "",
      dependent_first_choice_provider: "311636",
      dependent_first_choice_provider_name:
        "FORTMED MEDICAL CLINICS - MAKATI, INC.",
      dependent_first_choice_provider_location_name: "Marikina City",
      dependent_second_choice_provider: "",
      dependent_second_choice_provider_name: "",
      dependent_second_choice_provider_location_name: "",
    },
  ],
  lastDateUpdated: "2025-01-15T06:28:46.702Z",
};*/
// export const getMemberDependents = async ({
//   principalExternalId,
//   pageNumber,
//   displayPerPage,
// }: {
//   principalExternalId: string;
//   pageNumber: number;
//   displayPerPage: number;
// }) => {
//   const data = {
//     principalExternalId,
//     pageNumber,
//     displayPerPage,
//   };
//   const url = `${USER_API_URL}/users/get-member-dependent-ids`;
//   const headers = await getRequestHeaders(true, "authUser", "authToken");
//   const response = await doPost({ url, headers, data });

//   return response.data;
// };

export const getMemberDependents = async ({
  principalExternalId,
}: {
  principalExternalId: string;
}) => {
  const data = { principalExternalId };

  const url = `${USER_API_URL}/users/get-member-dependent-ids`; // adjust endpoint if needed
  const headers = await getRequestHeaders(true, "authUser", "authToken");

  const response = await doPost({
    url,
    headers,
    data,
  });

  const apiData = response.data as iApiResponse<iMultiplePolicyDataDependent>;

  return apiData.data;
};

export const getMemberEncounters = async ({
  params,
}: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyMemberEncounters.json`);
  return response.data;
};

export const getMemberKppProfile = async ({
  memberExternalID,
}: {
  memberExternalID: string;
}) => {
  const data = {
    memberExternalID,
  };
  const url = `${USER_API_URL}/users/get-konsulta-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });

  return {
    konsulta: response.data.konsulta as ViewKppInformation,
    success: response.data.success,
  };
};
