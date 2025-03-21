import { useEffect, useState } from "react";
import "./CompanyProfile.scss";
import { useHeaderStore } from "../../../stores/global/header";
import ROUTES_URL from "../../../routes/constants/routes";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { formatContactNumber, useBreakpoint } from "utils/global";
import { FileIcon } from "assets/index";
import { getAccountProfile } from "services/accounts";
import { useAuthStore } from "stores/global/auth";
import { iAccountProfile } from "types/User/account";
import { IonLabel } from "@ionic/react";
import { NoUploadedDocumentsIcon } from "assets/index";
import { UPLOADED_DOCUMENTS } from "./config";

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
    if (authUser?.employmentInformation?.account.id) {
      const accountId = authUser?.employmentInformation?.account.id;
      fetchAccountProfile(accountId);
    }
  }, [authUser]);

  const fetchAccountProfile = async (accountId: string) => {
    const resp = await getAccountProfile({ id: accountId });
    if (resp.status.success) {
      setOrganizationProfile(resp.data);
    }
  };

  const addHttps = (url: string) => {
    const regex = /^https:\/\//i;

    return regex.test(url) ? url : `https://${url}`;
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
                    <a
                      href={addHttps(organizationProfile?.website)}
                      target="_blank"
                    >
                      {organizationProfile?.website}
                    </a>
                  </p>
                </div>
              )}
              <div className="company-details-content cols-2">
                <p className="company-label">Industry</p>
                <p className="company-text">
                  {organizationProfile?.industry || "N/A"}
                </p>
              </div>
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
                  {formatContactNumber(
                    String(organizationProfile?.accountDetails?.contactNumber)
                  )}
                </p>
              </div>

              <div className="company-details-content cols-4">
                <p className="company-label">Email Address</p>
                <p className="company-text">
                  {organizationProfile?.accountDetails?.email || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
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
                  {organizationProfile?.address?.street || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Province </p>
                <p className="company-text">
                  {organizationProfile?.address?.provinceName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Municipality / City</p>
                <p className="company-text">
                  {organizationProfile?.address?.cityMunicipalityName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Barangay</p>
                <p className="company-text">
                  {organizationProfile?.address?.barangayName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
            </div>
            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">ZIP Code</p>
                <p className="company-text">
                  {organizationProfile?.address?.zipCode || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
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
                  {organizationProfile?.primaryContact?.firstName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Middle Name</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.middleName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Last Name</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.lastName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Suffix</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.suffix || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
            </div>
            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">Email Address </p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.email || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Contact Number </p>
                <p className="company-text">
                  {formatContactNumber(
                    String(organizationProfile?.primaryContact?.contactNumber)
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Designation</p>
                <p className="company-text">
                  {organizationProfile?.primaryContact?.designation || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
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
                  {organizationProfile?.secondaryContact?.firstName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Middle Name</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.middleName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Last Name</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.lastName || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Suffix</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.suffix || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
            </div>
            <div className="company-details-content-row">
              <div className="company-details-content cols-4">
                <p className="company-label">Email Address </p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.email || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Contact Number </p>
                <p className="company-text">
                  {formatContactNumber(
                    String(organizationProfile?.secondaryContact?.contactNumber)
                  )}
                </p>
              </div>
              <div className="company-details-content cols-4">
                <p className="company-label">Designation</p>
                <p className="company-text">
                  {organizationProfile?.secondaryContact?.designation || (
                    <IonLabel className="mn-not-available">N/A</IonLabel>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="company-details">
            <div className="company-detals-header">
              <div className="company-profile-subtitle">Uploaded Documents</div>
            </div>
            {organizationProfile?.uploadedDocuments &&
            organizationProfile?.uploadedDocuments?.length > 0 ? (
              <div className="company-details-content-row">
                {UPLOADED_DOCUMENTS.map((docs, index) => {
                  const uploadedDocument =
                    organizationProfile?.uploadedDocuments.find(
                      (item) => item.type === docs.type
                    );
                  console.info(index, uploadedDocument);
                  return (
                    <div
                      key={index}
                      className="company-details-content file-container"
                    >
                      <p className="company-label">
                        {uploadedDocument?.description || docs.description}
                      </p>
                      <div className="file-content">
                        <div className="file-content-desc">
                          <div className="file-icon">
                            {uploadedDocument?.url ? (
                              <FileIcon className="file" />
                            ) : (
                              <NoUploadedDocumentsIcon className="icon" />
                            )}
                          </div>
                          <div className="file-title">
                            <span
                              className={`filename ${
                                uploadedDocument?.name ? "" : "no-file"
                              }`}
                            >
                              {uploadedDocument?.name || docs?.name}
                            </span>
                            {uploadedDocument?.url && (
                              <span className="filesize">5.0MB</span>
                            )}
                          </div>
                        </div>
                        <div className="file-cta">
                          {uploadedDocument?.url && (
                            <button
                              className="file-cta-btn"
                              onClick={() =>
                                window.open(uploadedDocument?.url, "_blank")
                              }
                            >
                              Download
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {/* {organizationProfile?.uploadedDocuments?.map(
                  (uploadedDocument, index) => (
                    <div
                      key={index}
                      className="company-details-content cols-2 file-container"
                    >
                      <p className="company-label">
                        {uploadedDocument.description}
                      </p>
                      <div className="file-content">
                        <div className="file-content-desc">
                          <div className="file-icon">
                            <FileIcon />
                          </div>
                          <div className="file-title">
                            <span className="filename">
                              {uploadedDocument.name}.pdf
                            </span>
                            <span className="filesize">5.0MB</span>
                          </div>
                        </div>
                        <div className="file-cta">
                          <button
                            className="file-cta-btn"
                            onClick={() =>
                              window.open(uploadedDocument.url, "_blank")
                            }
                          >
                            Download
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                )} */}
              </div>
            ) : (
              <div className="no-uploaded-documents-container">
                <NoUploadedDocumentsIcon className="icon" />
                <IonLabel className="label">
                  No uploaded documents found.
                </IonLabel>
              </div>
            )}
            <p
              className={`company-details-footer-text ${
                organizationProfile?.uploadedDocuments?.length === 0 && "center"
              }`}
            >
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
