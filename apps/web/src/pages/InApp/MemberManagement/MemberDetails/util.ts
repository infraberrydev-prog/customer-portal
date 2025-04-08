import { DEFAULT_NO_VALUE } from "../../../../components/forms/MNFormInput/MNFormInput";
import { parsedNoValueField } from "../../../../components/forms/MNFormInput/util";
import {
  CivilStatusType,
  GenderType,
  NationalityType,
} from "../../../../types/Global/constants";
import { iGenericLookUpObj } from "../../../../types/Global/global";
import { iAddress } from "../../../../types/User/users";
import { numberFieldParser } from "../../../../utils/lib/common";
import { MemberDetailsForm } from "../store";

interface EmploymentInformation {
  employeeNumber: string;
  position: string;
  dateHired: string;
  workEmailAddress: string;
  workMobileNumber: string;
  tinNumber: string;
  grossMonthlySalary: number;
}

interface MemberInformation {
  memberExternalId?: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: GenderType;
  birthDate: string;
  civilStatus: CivilStatusType;
  nationality: NationalityType;
  placeOfBirthCountry: iGenericLookUpObj;
  placeOfBirthProvince: iGenericLookUpObj;
  placeOfBirthCityMunicipality: iGenericLookUpObj;
}

export interface EditMemberPayload {
  memberInformation?: Partial<MemberInformation>;
  employmentInformation?: Partial<EmploymentInformation>;
  currentAddress?: Partial<iAddress>;
  permanentAddress?: Partial<iAddress>;
}

interface KeyValue {
  value: string;
  key: string;
  label: string;
}

export interface FormDataInput {
  firstName: string;
  middleName: string;
  lastName: string;
  extensionName: string;
  gender: KeyValue;
  dateOfBirth: string;
  civilStatus: KeyValue;
  nationality: KeyValue;
  placeOfBirthCountry: KeyValue;
  placeOfBirthProvince: KeyValue;
  placeOfBirthMunicipality: KeyValue;
  employeeNumber: string;
  position: string;
  hireDate: string;
  workEmailAddress: string;
  workMobileNumber: string;
  tinNumber: string;
  grossMonthlySalary: string;
  currentStreetAddress: string;
  currentProvince: KeyValue;
  currentMunicipality: KeyValue;
  currentBarangay: KeyValue;
  currentZipCode: string;
  permanentStreetAddress: string;
  permanentProvince: KeyValue;
  permanentMunicipality: KeyValue;
  permanentBarangay: KeyValue;
  permanentZipCode: string;
}

interface CurrentData
  extends Omit<
    MemberDetailsForm,
    | "status"
    | "memberType"
    | "verifyIds"
    | "linkedIds"
    | "externalId"
    | "memberPhoto"
    | "cardInfo"
  > {}

export const getModifiedFields = (
  currentData: CurrentData,
  newData: FormDataInput
): EditMemberPayload => {
  const modifiedPayload: EditMemberPayload = {};

  // Helper function to compare and assign modified fields
  const compareAndAssign = <T extends object, K extends keyof T>(
    key: K,
    newValue: T[K] | KeyValue,
    oldValue: T[K] | { code: GenderType | NationalityType },
    parentKey?: keyof EditMemberPayload
  ) => {
    // Extract actual value if newValue is an object with `value` key
    const extractedNewValue: T[K] =
      newValue && typeof newValue === "object" && "value" in newValue
        ? (newValue.value as T[K])
        : (newValue as T[K]);

    // Extract actual value if oldValue is an object with `code` key
    const extractedOldValue: T[K] =
      oldValue && typeof oldValue === "object" && "code" in oldValue
        ? (oldValue.code as T[K])
        : (oldValue as T[K]);
    if (
      extractedNewValue !== DEFAULT_NO_VALUE && // note: this handle the NA value
      extractedNewValue !== extractedOldValue
    ) {
      if (parentKey) {
        if (!modifiedPayload[parentKey]) modifiedPayload[parentKey] = {};
        (modifiedPayload[parentKey] as Partial<T>)[key] = extractedNewValue;
      } else {
        (modifiedPayload as Partial<T>)[key] = extractedNewValue;
      }
    }
  };

  // Member Information
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "firstName",
    newData.firstName,
    currentData.firstName,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "middleName",
    parsedNoValueField(newData.middleName),
    currentData.middleName,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "lastName",
    newData.lastName,
    currentData.lastName,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "suffix",
    newData.extensionName,
    currentData.extensionName,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "gender",
    newData.gender,
    currentData.gender as GenderType,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "birthDate",
    newData.dateOfBirth,
    currentData.dateOfBirth,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "civilStatus",
    newData.civilStatus,
    currentData.civilStatus as iGenericLookUpObj,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "nationality",
    newData.nationality,
    currentData.nationality as iGenericLookUpObj,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "placeOfBirthCountry",
    newData.placeOfBirthCountry,
    currentData.placeOfBirthCountry as iGenericLookUpObj,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "placeOfBirthProvince",
    newData.placeOfBirthProvince,
    currentData.placeOfBirthProvince as iGenericLookUpObj,
    "memberInformation"
  );
  compareAndAssign<MemberInformation, keyof MemberInformation>(
    "placeOfBirthCityMunicipality",
    newData.placeOfBirthMunicipality,
    currentData.placeOfBirthMunicipality as iGenericLookUpObj,
    "memberInformation"
  );

  // Employment Information
  compareAndAssign<EmploymentInformation, keyof EmploymentInformation>(
    "employeeNumber",
    newData.employeeNumber,
    currentData.employeeNumber,
    "employmentInformation"
  );
  compareAndAssign<EmploymentInformation, keyof EmploymentInformation>(
    "position",
    newData.position,
    currentData.position,
    "employmentInformation"
  );
  compareAndAssign<EmploymentInformation, keyof EmploymentInformation>(
    "dateHired",
    newData.hireDate,
    currentData.hireDate,
    "employmentInformation"
  );
  compareAndAssign<EmploymentInformation, keyof EmploymentInformation>(
    "workEmailAddress",
    newData.workEmailAddress,
    currentData.workEmailAddress,
    "employmentInformation"
  );
  compareAndAssign<EmploymentInformation, keyof EmploymentInformation>(
    "workMobileNumber",
    newData.workMobileNumber,
    currentData.workMobileNumber as string,
    "employmentInformation"
  );
  compareAndAssign<EmploymentInformation, keyof EmploymentInformation>(
    "tinNumber",
    newData.tinNumber.replace(/-/g, ""),
    currentData.tinNumber.replace(/-/g, ""),
    "employmentInformation"
  );
  compareAndAssign<EmploymentInformation, keyof EmploymentInformation>(
    "grossMonthlySalary",
    numberFieldParser(newData.grossMonthlySalary),
    numberFieldParser(currentData.grossMonthlySalary),
    "employmentInformation"
  );

  // Current Address
  compareAndAssign<iAddress, keyof iAddress>(
    "streetAddress",
    newData.currentStreetAddress,
    currentData.currentStreetAddress,
    "currentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "province",
    newData.currentProvince,
    currentData.currentProvince as iGenericLookUpObj,
    "currentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "cityMunicipality",
    newData.currentMunicipality,
    currentData.currentMunicipality as iGenericLookUpObj,
    "currentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "barangay",
    newData.currentBarangay,
    currentData.currentBarangay as iGenericLookUpObj,
    "currentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "zipCode",
    newData.currentZipCode,
    currentData.currentZipCode as string,
    "currentAddress"
  );

  // Permanent Address
  compareAndAssign<iAddress, keyof iAddress>(
    "streetAddress",
    newData.permanentStreetAddress,
    currentData.permanentStreetAddress,
    "permanentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "province",
    newData.permanentProvince,
    currentData.permanentProvince as iGenericLookUpObj,
    "permanentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "cityMunicipality",
    newData.permanentMunicipality,
    currentData.permanentMunicipality as iGenericLookUpObj,
    "permanentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "barangay",
    newData.permanentBarangay,
    currentData.permanentBarangay as iGenericLookUpObj,
    "permanentAddress"
  );
  compareAndAssign<iAddress, keyof iAddress>(
    "zipCode",
    newData.permanentZipCode,
    currentData.permanentZipCode as string,
    "permanentAddress"
  );

  return modifiedPayload;
};
