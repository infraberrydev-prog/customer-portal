import { useEffect, useState } from "react";
import "./CompanyProfile.scss";
import { useHeaderStore } from "../../../stores/global/header";
import ROUTES_URL from "../../../routes/constants/routes";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "utils/global";
import { FileIcon } from "assets/index";
import { getAccountProfile } from "services/accounts";
import { useAuthStore } from "stores/global/auth";
import { iAccountProfile } from "types/User/account";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.profile.index, text: "Organization Profile" },
];
const CompanyProfile = () => {
  const { setBreadcrumbsItems } = useHeaderStore();
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const [organizationProfile, setOrganizationProfile] =
    useState<iAccountProfile>();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
    if (authUser?.profile?.accountId) {
      const accountId = authUser?.profile?.accountId;
      fetchAccountProfile(accountId);
    }
  }, [authUser]);

  const fetchAccountProfile = async (accountId: string) => {
    const resp = await getAccountProfile({ id: accountId });
    if (resp.status.success) {
      setOrganizationProfile(resp.data);
    }
  };

  return (
    <MNPageNavAnimation>
      <div className={`company-profile-page ${breakpoint}`}>
        <MNBreadcrumbs />
        <div className="company-profile-container">
          {/* <div className="company-profile-title">Company Details</div>
          <div className="company-profile-subtitle">
            View your company details below.
          </div> */}
          <div className="company-details">
            <div className="company-detals-header">
              <div className="company-profile-title">
                {organizationProfile?.name}
              </div>
            </div>
            <div className="company-details-content-row">
              {organizationProfile?.website && (
                <div className="company-details-content cols-2">
                  <p className="company-label">Website</p>
                  <p className="company-text">
                    <a href={organizationProfile?.website} target="_blank">
                      {organizationProfile?.website}
                    </a>
                  </p>
                </div>
              )}
              {organizationProfile?.industry && (
                <div className="company-details-content cols-2">
                  <p className="company-label">Industry</p>
                  <p className="company-text">
                    {organizationProfile?.industry}
                  </p>
                </div>
              )}
            </div>
            {/* <div className="company-details-content">
              <p className="company-label">Description</p>
              <p className="company-text">
                For over 30 years, FX Manufacturing has been a trusted leader in
                the production of high-quality industrial materials, including
                advanced plastics, precision-engineered metals, and specialized
                industrial gasses. Driven by innovation and a commitment to
                excellence, we’ve built a reputation for delivering reliable
                solutions that empower industries worldwide.
              </p>
            </div> */}
          </div>

          <div className="company-details">
            <div className="company-detals-header">
              <div className="company-profile-subtitle">
                Organization Details
              </div>
            </div>

            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">Contact Number </p>
                <p className="company-text">
                  {organizationProfile?.accountDetails?.contactNumber || "N/A"}
                </p>
              </div>

              <div className="company-details-content cols-4">
                <p className="company-label">Email Address</p>
                <p className="company-text">
                  {organizationProfile?.accountDetails?.email || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Number of Members</p>
                <p className="company-text">
                  {organizationProfile?.accountDetails?.numberOfEmployees ||
                    "N/A"}
                </p>
              </div>
            </div>

            <div className="company-detals-header">
              <div className="company-profile-subtitle">
                Organization Address
              </div>
            </div>

            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">Street Address</p>
                <p className="company-text">
                  {organizationProfile?.address?.street || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Province </p>
                <p className="company-text">
                  {organizationProfile?.address?.provinceName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Municipality / City</p>
                <p className="company-text">
                  {organizationProfile?.address?.cityMunicipalityName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Barangay</p>
                <p className="company-text">
                  {organizationProfile?.address?.barangayName || "N/A"}
                </p>
              </div>
            </div>
            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">ZIP Code</p>
                <p className="company-text">
                  {organizationProfile?.address?.zipCode || "N/A"}
                </p>
              </div>
            </div>
          </div>

          <div className="company-details">
            <div className="company-detals-header">
              <div className="company-profile-subtitle">
                Primary Contact Person
              </div>
            </div>

            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">First Name </p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.firstName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Middle Name</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.middleName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Last Name</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.lastName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Suffix</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.suffix || "N/A"}
                </p>
              </div>
            </div>
            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">Email Address </p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.email || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Contact Number </p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.contactNumber || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Designation</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.designation || "N/A"}
                </p>
              </div>
            </div>

            <div className="company-detals-header">
              <div className="company-profile-subtitle">
                Secondary Contact Person
              </div>
            </div>

            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">First Name </p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.firstName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Middle Name</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.middleName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Last Name</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.lastName || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Suffix</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.suffix || "N/A"}
                </p>
              </div>
            </div>
            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">Email Address </p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.email || "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Contact Number </p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.contactNumber ||
                    "N/A"}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Designation</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.designation || "N/A"}
                </p>
              </div>
            </div>
          </div>

          <div className="company-details">
            <div className="company-detals-header">
              <div className="company-profile-subtitle">Uploaded Documents</div>
            </div>
            <div className="company-details-content-row">
              <div className="company-details-content cols-2 file-container">
                <p className="company-label">Customer Contract</p>
                <div className="file-content">
                  <div className="file-content-desc">
                    <div className="file-icon">
                      <FileIcon />
                    </div>
                    <div className="file-title">
                      <span className="filename">mediflex_contract.pdf</span>
                      <span className="filesize">800KB</span>
                    </div>
                  </div>
                  <div className="file-cta">
                    <button className="file-cta-btn" onClick={() => {}}>
                      Download
                    </button>
                  </div>
                </div>
              </div>
              <div className="company-details-content cols-2 file-container">
                <p className="company-label">SEC or DTI Registration</p>
                <div className="file-content">
                  <div className="file-content-desc">
                    <div className="file-icon">
                      <FileIcon />
                    </div>
                    <div className="file-title">
                      <span className="filename">BIR 2303.doc</span>
                      <span className="filesize">5.0MB</span>
                    </div>
                  </div>
                  <div className="file-cta">
                    {/* <button className="file-cta-btn" onClick={() => {}}>
                      View
                    </button> */}
                    <button className="file-cta-btn" onClick={() => {}}>
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="company-details-content-row">
              <div className="company-details-content cols-2 file-container">
                <p className="company-label">BIR 2303</p>
                <div className="file-content">
                  <div className="file-content-desc">
                    <div className="file-icon">
                      <FileIcon />
                    </div>
                    <div className="file-title">
                      <span className="filename">sec_registration2024.doc</span>
                      <span className="filesize">5.0MB</span>
                    </div>
                  </div>
                  <div className="file-cta">
                    {/* <button className="file-cta-btn" onClick={() => {}}>
                      View
                    </button> */}
                    <button className="file-cta-btn" onClick={() => {}}>
                      Download
                    </button>
                  </div>
                </div>
              </div>
              <div className="company-details-content cols-2 file-container">
                <p className="company-label">Business Permit</p>
                <div className="file-content">
                  <div className="file-content-desc">
                    <div className="file-icon">
                      <FileIcon />
                    </div>
                    <div className="file-title">
                      <span className="filename">business_permit.doc</span>
                      <span className="filesize">5.0MB</span>
                    </div>
                  </div>
                  <div className="file-cta">
                    {/* <button className="file-cta-btn" onClick={() => {}}>
                      View
                    </button> */}
                    <button className="file-cta-btn" onClick={() => {}}>
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="company-details-footer-text">
              For any concerns regarding your uploaded document, kindly contact
              us <b>mediflex_contactus@medilink.ph</b>
            </p>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default CompanyProfile;
