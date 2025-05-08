import "./StepOneConfirm.scss";
import { useBreakpoint } from "utils/global";
import { useMemberProfileSetupStore } from "../../store";
import { shallow } from "zustand/shallow";
import {
  formatContactNumber,
  formatCurrency,
} from "../../../../../utils/lib/common";
import { MNKeyValuePair } from "../../../../../components/MNKeyValuePair/MNKeyValuePair";

const StepOneConfirm = () => {
  const breakpoint = useBreakpoint();
  const [memberProfileDetails] = useMemberProfileSetupStore(
    (store) => [store.memberProfileDetails],
    shallow
  );

  return (
    <div className={`step-one-confirm ${breakpoint}`}>
      <div className="details-section">
        <div className="details-section-title"> Member Information </div>
        <div className="details-section-content">
          <div className="mn-flex gap-8 confirm-identity-column">
            <MNKeyValuePair
              className="row-item"
              keyText="First Name"
              value={
                memberProfileDetails?.memberProfile.profile.personal.firstName
              }
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Middle Name"
              value={
                memberProfileDetails?.memberProfile.profile.personal.middleName
              }
            />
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
              keyText="Civil Status"
              value={
                memberProfileDetails?.memberProfile.profile.personal.civilStatus
                  .description
              }
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Place of Birth - Country"
              value={
                memberProfileDetails?.memberProfile.profile.placeOfBirth.country
                  .description
              }
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Place of Birth - Municipality / City"
              value={
                memberProfileDetails?.memberProfile.profile.placeOfBirth
                  .cityMunicipality.description
              }
            />
          </div>
          <div className="mn-flex gap-8 confirm-identity-column">
            <MNKeyValuePair
              className="row-item"
              keyText="Last Name"
              value={
                memberProfileDetails?.memberProfile.profile.personal.lastName
              }
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Extension / Suffix"
              value={
                memberProfileDetails?.memberProfile.profile.personal.suffix
              }
            />
            <MNKeyValuePair
              className="row-item"
              keyText="Date of Birth"
              value={
                memberProfileDetails?.memberProfile.profile.personal.dateOfBirth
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
            <MNKeyValuePair
              className="row-item"
              keyText="Place of Birth - Province"
              value={
                memberProfileDetails?.memberProfile.profile.placeOfBirth
                  .province.description
              }
            />
          </div>
        </div>
      </div>
      {memberProfileDetails &&
        memberProfileDetails?.memberProfile.employmentInformation && (
          <div className="details-section">
            <div className="details-section-title">
              {" "}
              Employement Information{" "}
            </div>
            <div className="details-section-content">
              <div className="mn-flex gap-8 confirm-identity-column">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Employee ID"
                  value={
                    memberProfileDetails?.memberProfile.employmentInformation
                      .employeeId
                  }
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Hire Date"
                  value={
                    memberProfileDetails?.memberProfile.employmentInformation
                      .dateHired
                  }
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Work Contact Number"
                  value={formatContactNumber(
                    memberProfileDetails?.memberProfile.employmentInformation
                      .workMobileNumber ?? ""
                  )}
                />
              </div>
              <div className="mn-flex gap-8 confirm-identity-column">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Position"
                  value={
                    memberProfileDetails?.memberProfile.employmentInformation
                      .position
                  }
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Work Email Address"
                  value={
                    memberProfileDetails?.memberProfile.employmentInformation
                      .workEmailAddress
                  }
                />
              </div>
            </div>
          </div>
        )}

      {memberProfileDetails &&
        memberProfileDetails?.memberProfile.accountDetails &&
        memberProfileDetails?.memberProfile.accountDetails.accountNumber && (
          <div className="details-section">
            <div className="details-section-title">Account Details</div>
            <div className="mn-flex column gap-8">
              <MNKeyValuePair
                className="row-item"
                keyText="Account Number"
                value={
                  memberProfileDetails?.memberProfile.accountDetails
                    ?.accountNumber
                    ? memberProfileDetails?.memberProfile.accountDetails?.accountNumber?.toString()
                    : ""
                }
              />
              <div className="mn-flex gap-8">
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
                  value={formatContactNumber(
                    memberProfileDetails?.memberProfile.accountDetails
                      ?.coverageStartDate ?? ""
                  )}
                />
              </div>
              <div className="mn-flex gap-8">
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
                  keyText="Plan Type"
                  value={
                    memberProfileDetails?.memberProfile.accountDetails?.planType
                  }
                />
              </div>
              <div className="mn-flex gap-8">
                <MNKeyValuePair
                  className="row-item"
                  keyText="Maximum Coverage Limit"
                  value={formatCurrency(
                    memberProfileDetails?.memberProfile.accountDetails
                      ?.maximumCoverageLimit
                  )}
                />
              </div>
            </div>
          </div>
        )}
      <div className="details-section">
        <div className="details-section-title"> Current Address </div>
        <div className="details-section-content">
          <div className="address-details-container">
            <MNKeyValuePair
              className="row-item full"
              keyText="Street Address"
              value={
                memberProfileDetails?.memberProfile.address.currentAddress
                  .streetAddress
              }
            />
            <div className="mn-flex gap-8 address-row">
              <MNKeyValuePair
                className="row-item"
                keyText="Province"
                value={
                  memberProfileDetails?.memberProfile.address.currentAddress
                    .province.description
                }
              />
              <MNKeyValuePair
                className="row-item"
                keyText="Municipality / City"
                value={
                  memberProfileDetails?.memberProfile.address.currentAddress
                    .cityMunicipality.description
                }
              />
            </div>
            <div className="mn-flex gap-8 address-row">
              <MNKeyValuePair
                className="row-item"
                keyText="Barangay"
                value={
                  memberProfileDetails?.memberProfile.address.currentAddress
                    .barangay.description
                }
              />
              <MNKeyValuePair
                className="row-item"
                keyText="Zip Code"
                value={
                  memberProfileDetails?.memberProfile.address.currentAddress
                    .zipCode
                }
              />
            </div>
          </div>
        </div>
      </div>
      <div className="details-section">
        <div className="details-section-title"> Permanent Address </div>
        <div className="details-section-content">
          <div className="address-details-container">
            <MNKeyValuePair
              className="row-item full"
              keyText="Street Address"
              value={
                memberProfileDetails?.memberProfile.address.permanentAddress
                  .streetAddress
              }
            />
            <div className="mn-flex gap-8 address-row">
              <MNKeyValuePair
                className="row-item"
                keyText="Province"
                value={
                  memberProfileDetails?.memberProfile.address.permanentAddress
                    .province.description
                }
              />
              <MNKeyValuePair
                className="row-item"
                keyText="Municipality / City"
                value={
                  memberProfileDetails?.memberProfile.address.permanentAddress
                    .cityMunicipality.description
                }
              />
            </div>
            <div className="mn-flex gap-8 address-row">
              <MNKeyValuePair
                className="row-item"
                keyText="Barangay"
                value={
                  memberProfileDetails?.memberProfile.address.permanentAddress
                    .barangay.description
                }
              />
              <MNKeyValuePair
                className="row-item"
                keyText="Zip Code"
                value={
                  memberProfileDetails?.memberProfile.address.permanentAddress
                    .zipCode
                }
              />
            </div>
          </div>
        </div>
      </div>
      {memberProfileDetails &&
        memberProfileDetails?.memberProfile.emergencyContact && (
          <div className="details-section">
            <div className="details-section-title">
              Emergency Contact Details
            </div>
            <div className="details-section-content">
              <div className="address-details-container">
                <div className="mn-flex gap-8 address-row">
                  <MNKeyValuePair
                    className="row-item"
                    keyText="Full Name"
                    value={
                      memberProfileDetails?.memberProfile.emergencyContact.name
                    }
                  />
                </div>
                <div className="mn-flex gap-8 address-row"></div>
                <MNKeyValuePair
                  className="row-item emergency-address"
                  keyText="Address"
                  value={
                    memberProfileDetails?.memberProfile.emergencyContact.address
                  }
                />
                <MNKeyValuePair
                  className="row-item"
                  keyText="Mobile Number"
                  value={formatContactNumber(
                    memberProfileDetails?.memberProfile.emergencyContact
                      .contactNumber ?? ""
                  )}
                />
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default StepOneConfirm;
