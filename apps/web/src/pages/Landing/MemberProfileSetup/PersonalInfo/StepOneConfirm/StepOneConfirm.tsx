import "./StepOneConfirm.scss";
import { useBreakpoint } from "utils/global";
import { useMemberProfileSetupStore } from "../../store";
import { shallow } from "zustand/shallow";
import {
  formatContactNumber,
  formatTINnumber,
  // formatCurrency,
  // formatToTitleCase,
  // formatToTitleCaseExtensionName,
} from "../../../../../utils/lib/common";
import { MNKeyValuePair } from "../../../../../components/MNKeyValuePair/MNKeyValuePair";
// import { isEmpty } from "lodash";

// import { IonCheckbox } from "@ionic/react";
// import { iAddress } from "types/User/users";
import MNAccordionWrapper from "../../../../../components/MNAccordionWrapper/MNAccordionWrapper";
// import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";
// import { IS_DEMO } from "types/Global/constants";

const StepOneConfirm = () => {
  const breakpoint = useBreakpoint();
  // const { isOona } = useSubdomainStore();
  const [memberProfileDetails] = useMemberProfileSetupStore(
    (store) => [store.memberProfileDetails],
    shallow
  );

  // const emergencyContact =
  //   memberProfileDetails?.memberProfile?.emergencyContact;

  // const { name, address, contactNumber } = emergencyContact || {};
  // const hasEmergencyContactDetails = name || address || contactNumber;

  const employmentInformation =
    memberProfileDetails?.memberProfile?.employmentInformation;

  const organizationName = memberProfileDetails?.memberProfile?.account?.name;

  const {
    employeeId,
    dateHired,
    workMobileNumber,
    position,
    workEmailAddress,
    tinNumber,
  } = employmentInformation || {};

  const hasEmploymentInfo =
    employeeId || dateHired || workMobileNumber || position || workEmailAddress;

  // const isSameAddress = (current: iAddress, permanent: iAddress): boolean => {
  //   if (!current || !permanent) return false;

  //   return (
  //     current.streetAddress === permanent.streetAddress &&
  //     current.province?.code === permanent.province?.code &&
  //     current.cityMunicipality?.code === permanent.cityMunicipality?.code &&
  //     current.barangay?.code === permanent.barangay?.code &&
  //     current.zipCode === permanent.zipCode
  //   );
  // };
  return (
    <div className={`step-one-confirm ${breakpoint}`}>
      <div className="details-section">
        {/* <MNAccordionWrapper
          title="Member Information"
          defaultOpen={true}
          classStyles="profile-setup-accordion"
        >
          <div className="details-section-content">
            <div className="mn-flex gap-8 column">
              <div className="mn-flex gap-8 confirm-identity-row column">
                <MNKeyValuePair
                  className="row-item"
                  keyText="First Name"
                  value={formatToTitleCase(
                    memberProfileDetails?.memberProfile.profile.personal
                      .firstName
                  )}
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Last Name"
                  value={formatToTitleCase(
                    memberProfileDetails?.memberProfile.profile.personal
                      .lastName
                  )}
                />
              </div>
              <div className="mn-flex gap-8 confirm-identity-row">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Middle Name"
                  value={formatToTitleCase(
                    memberProfileDetails?.memberProfile.profile.personal
                      .middleName
                  )}
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Extension / Suffix"
                  value={formatToTitleCaseExtensionName(
                    memberProfileDetails?.memberProfile.profile.personal.suffix
                  )}
                />
              </div>
              <div className="mn-flex gap-8 confirm-identity-row">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Gender"
                  value={
                    memberProfileDetails?.memberProfile.profile.personal.gender
                      .description
                  }
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Date of Birth"
                  value={
                    memberProfileDetails?.memberProfile.profile.personal
                      .dateOfBirth
                  }
                />
              </div>
              <div className="mn-flex gap-8 confirm-identity-row">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Civil Status"
                  value={
                    memberProfileDetails?.memberProfile.profile.personal
                      .civilStatus.description
                  }
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Nationality"
                  value={
                    memberProfileDetails?.memberProfile.profile.nationality
                      .description
                  }
                />
              </div>
              <div className="mn-flex gap-8 confirm-identity-row column">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Place of Birth - Country"
                  value={
                    memberProfileDetails?.memberProfile.profile.placeOfBirth
                      ?.country.description
                  }
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Place of Birth - Province"
                  value={
                    memberProfileDetails?.memberProfile.profile.placeOfBirth
                      ?.province.description
                  }
                />
              </div>
              <div className="mn-flex gap-8 confirm-identity-row">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Place of Birth - Municipality / City"
                  value={
                    memberProfileDetails?.memberProfile.profile.placeOfBirth
                      ?.cityMunicipality.description
                  }
                />
              </div>
            </div>
          </div>
        </MNAccordionWrapper> */}
      </div>
      {hasEmploymentInfo && (
        // <div className="details-section">
        <div className="mn-flex column">
          <MNAccordionWrapper
            title="Employment Information"
            defaultOpen={true}
            classStyles="profile-setup-accordion"
          >
            {/* <div className="details-section-content"> */}
            {/* <div className="mn-flex gap-8 confirm-identity-column"> */}
            <div className="confirm-identity-column">
              <MNKeyValuePair
                className={`row-item ${breakpoint}`}
                // keyText="Employee ID"
                keyText="Employee Number"
                value={employeeId}
              />
              <MNKeyValuePair
                className={`row-item ${breakpoint}`}
                keyText="Organization Name"
                value={organizationName}
              />
              <MNKeyValuePair
                className={`row-item ${breakpoint}`}
                keyText="Position"
                value={position}
              />
              <MNKeyValuePair
                className="row-item"
                keyText="Hire Date"
                value={dateHired}
              />
              <MNKeyValuePair
                className={`row-item ${breakpoint}`}
                keyText="Work Email Address"
                value={workEmailAddress}
              />
              <MNKeyValuePair
                className="row-item"
                keyText="Work Contact Number"
                value={formatContactNumber(workMobileNumber ?? "")}
              />
              <MNKeyValuePair
                className="row-item"
                keyText="TIN"
                value={formatTINnumber(String(tinNumber))}
              />
              {/* </div> */}
              {/* <div className="mn-flex gap-8 confirm-identity-column"> */}
            </div>
            {/* </div> */}
            {/* </div> */}
          </MNAccordionWrapper>
        </div>
      )}
      {/* {memberProfileDetails &&
        memberProfileDetails?.memberProfile.accountDetails &&
        memberProfileDetails?.memberProfile.accountDetails.accountNumber && (
          <div className="details-section">
            <MNAccordionWrapper
              title="Account Details"
              defaultOpen={true}
              classStyles="profile-setup-accordion"
            >
              <div className="details-section-content account">
                <div className="mn-flex column gap-8 w-full">
                  <MNKeyValuePair
                    className="row-item"
                    keyText={
                      isOona || IS_DEMO ? "Policy Number" : "Account Number"
                    }
                    value={
                      memberProfileDetails?.memberProfile.accountDetails
                        ?.accountNumber
                        ? memberProfileDetails?.memberProfile.accountDetails?.accountNumber?.toString()
                        : ""
                    }
                  />
                  <div className="mn-flex gap-8 w-full">
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Account Type"
                      value={
                        memberProfileDetails?.memberProfile.accountDetails
                          ?.accountType
                      }
                    />
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Coverage Start Date"
                      value={
                        memberProfileDetails?.memberProfile.accountDetails
                          ?.coverageStartDate ?? ""
                      }
                    />
                  </div>
                  <div className="mn-flex gap-8 w-full">
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Coverage End Date"
                      value={
                        memberProfileDetails?.memberProfile.accountDetails
                          ?.coverageEndDate
                      }
                    />
                    <MNKeyValuePair
                      className="row-item"
                      keyText={isOona ? "Plan" : "Plan Type"}
                      value={
                        memberProfileDetails?.memberProfile.accountDetails?.plan
                          ?.description
                      }
                    />
                  </div>
                  <div className="mn-flex gap-8 w-full">
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Maximum Coverage Limit"
                      value={formatCurrency(
                        // TODO: PHILG-5225 - BE should give currency
                        memberProfileDetails?.memberProfile.accountDetails
                          ?.maximumCoverageLimit
                      )}
                    />
                  </div>
                </div>
              </div>
            </MNAccordionWrapper>
          </div>
        )} */}

      {/* {memberProfileDetails?.memberProfile.address &&
        memberProfileDetails?.memberProfile.address?.currentAddress &&
        !isEmpty(
          memberProfileDetails?.memberProfile.address?.currentAddress?.province
            .code
        ) && (
          <div className="details-section">
            <MNAccordionWrapper
              title="Current Address"
              defaultOpen={true}
              classStyles="profile-setup-accordion"
            >
              <div className="details-section-content">
                <div className="address-details-container">
                  <MNKeyValuePair
                    className="row-item full"
                    keyText="Street Address"
                    value={formatToTitleCase(
                      memberProfileDetails?.memberProfile.address
                        ?.currentAddress.streetAddress
                    )}
                  />
                  <div className="mn-flex gap-8 address-row column">
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Province"
                      value={
                        memberProfileDetails?.memberProfile.address
                          ?.currentAddress.province.description
                      }
                    />
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Municipality / City"
                      value={
                        memberProfileDetails?.memberProfile.address
                          ?.currentAddress.cityMunicipality.description
                      }
                    />
                  </div>
                  <div className="mn-flex gap-8 address-row">
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Barangay"
                      value={
                        memberProfileDetails?.memberProfile.address
                          ?.currentAddress.barangay.description
                      }
                    />
                    <MNKeyValuePair
                      className="row-item"
                      keyText="Zip Code"
                      value={
                        memberProfileDetails?.memberProfile.address
                          ?.currentAddress.zipCode
                      }
                    />
                  </div>
                </div>
              </div>
            </MNAccordionWrapper>
          </div>
        )} */}

      {/* {memberProfileDetails?.memberProfile.address &&
        memberProfileDetails?.memberProfile.address?.permanentAddress &&
        !isEmpty(
          memberProfileDetails?.memberProfile.address?.permanentAddress
            ?.province.code
        ) && (
          <div className="details-section">
            <MNAccordionWrapper
              title="Permanent Address"
              defaultOpen={true}
              classStyles="profile-setup-accordion"
            >
              <div className="details-section-content">
                {isSameAddress(
                  memberProfileDetails?.memberProfile.address.currentAddress,
                  memberProfileDetails?.memberProfile.address.permanentAddress
                ) ? (
                  <div className="address-same">
                    <IonCheckbox
                      className="mn-checkbox"
                      mode="md"
                      checked={true}
                      disabled={true}
                      role="mn-checkbox"
                      labelPlacement="end"
                    />{" "}
                    Same as current address
                  </div>
                ) : (
                  <div className="address-details-container">
                    <MNKeyValuePair
                      className="row-item full"
                      keyText="Street Address"
                      value={formatToTitleCase(
                        memberProfileDetails?.memberProfile.address
                          ?.permanentAddress.streetAddress
                      )}
                    />
                    <div className="mn-flex gap-8 address-row">
                      <MNKeyValuePair
                        className="row-item"
                        keyText="Province"
                        value={
                          memberProfileDetails?.memberProfile.address
                            ?.permanentAddress.province.description
                        }
                      />
                      <MNKeyValuePair
                        className="row-item"
                        keyText="Municipality / City"
                        value={
                          memberProfileDetails?.memberProfile.address
                            ?.permanentAddress.cityMunicipality.description
                        }
                      />
                    </div>
                    <div className="mn-flex gap-8 address-row">
                      <MNKeyValuePair
                        className="row-item"
                        keyText="Barangay"
                        value={
                          memberProfileDetails?.memberProfile.address
                            ?.permanentAddress.barangay.description
                        }
                      />
                      <MNKeyValuePair
                        className="row-item"
                        keyText="Zip Code"
                        value={
                          memberProfileDetails?.memberProfile.address
                            ?.permanentAddress.zipCode
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            </MNAccordionWrapper>
          </div>
        )} */}
      {/* {hasEmergencyContactDetails && (
        <div className="details-section">
          <MNAccordionWrapper
            title="Emergency Contact Details"
            defaultOpen={true}
            classStyles="profile-setup-accordion"
          >
            <div className="details-section-content">
              <div className="address-details-container">
                <div className="mn-flex gap-8 address-row">
                  <MNKeyValuePair
                    className="row-item"
                    keyText="Full Name"
                    value={formatToTitleCase(name)}
                  />
                </div>
                <div className="mn-flex gap-8 address-row"></div>
                <MNKeyValuePair
                  className="row-item emergency-address"
                  keyText="Address"
                  value={formatToTitleCase(address)}
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Mobile Number"
                  value={formatContactNumber(contactNumber ?? "")}
                />
              </div>
            </div>
          </MNAccordionWrapper>
        </div>
      )} */}
    </div>
  );
};

export default StepOneConfirm;
