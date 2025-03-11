import axios from "axios";
import { doPost, getRequestHeaders } from "../../api/api";
import { ViewKppInformation } from "../../types/User/users";
import { ResponseMetaData } from "../../types/Global/global";
import { iCompanyMember } from "../../pages/InApp/MemberManagement/MemberTable/Columns";
import { useAuthStore } from "stores/global/auth";
import { shallow } from "zustand/shallow";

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
export const getMemberDependents = async ({
  params,
}: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyMemberDependents.json`);
  return response.data;
};

export const getMemberEncounters = async ({
  params,
}: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyMemberEncounters.json`);
  return response.data;
};

export const getCompanyMembers = async ({ params }: iMemberDependentProps) => {
  console.info(params);
  const response = await axios.get(`${API_URL}dummyCompanyMembers.json`);
  const data = { ...response.data } as {
    data: iCompanyMember[];
    meta: ResponseMetaData;
  }; // TODO: refactor types here move it to types folder for members - company
  return data;
};

export const getMemberKppProfile = async ({ memberExternalID }: { memberExternalID: string }) => {
  const [setUserKppProfile] = useAuthStore((store) => [store.setUserKppProfile], shallow);
  const data = {
    memberExternalID,
  };
  // simulate hr account
  /*
  if (email.toLowerCase().includes("hr")) {
    const response = {
      konsulta: { ...konsulta, email: email },
    };

    return {
      konsulta: response.konsulta as ViewKppInformation,
    };
  } */
  const url = `${USER_API_URL}/users/get-konsulta-profile`;
  const headers = await getRequestHeaders(true, "authUser", "authToken");
  const response = await doPost({ url, headers, data });
  if (response?.data?.success) {
    setUserKppProfile(response.data.konsulta);
  } else {
    setUserKppProfile(null);
  }
  console.log("member.ts resp: ", response.data.konsulta);

  return {
    konsulta: response.data.konsulta as ViewKppInformation,
    success: response.data.success,
  };
};
