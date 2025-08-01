import "./MemberCertificate.scss";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useBreakpoint } from "utils/global";
import { SiteLogo, VerifiedGreenIcon } from "assets";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { getMemberQRDetails } from "services/memberManagement";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { IonSpinner } from "@ionic/react";

const MemberCertificate = () => {
  const breakpoint = useBreakpoint();
  const { id } = useParams();

  const { 
    error,
    isError,
    isLoading,
    data: memberData,
  } = useQuery({
    queryKey: ["GET_MEMBER_QR_DETAILS"],
    queryFn: async () => {
      if (id) {
        const fetchData = await getMemberQRDetails({ memberId: id });
        if (fetchData) {
          return fetchData;
        } else {
          return null;
        }
      }
      return null;
    },
    retry: 1,
  });

  useMNDisplayError({
    isError,
    error,
  });

  return (
    <MNPageNavAnimation>
      <div className={`member-certificate-cntr ${breakpoint}`}>
        <div className="mn-bg-pattern" />
        <div className="member-cert-content">
          <div className="member-cert-content-cntr">
            <SiteLogo className="member-cert-logo" />
            {isLoading ? (
              <div className="center-spinner">
                <IonSpinner color="primary" />
              </div>
            ):(
              <>
              <div className="member-cert-contents">
                <div className="member-cert-card">
                  <div className="mc-row name">
                    <KeyValuePair
                      keyText="Full Name"
                      value={memberData?.memberDetails?.name || "-"}
                    />
                  </div>
                  <div className="mc-row">
                    <KeyValuePair
                      keyText="Gender"
                      value={memberData?.memberDetails?.gender || "-"}
                    />
                    <KeyValuePair
                      keyText="Date of Birth"
                      value={memberData?.memberDetails?.dateOfBirth || "-"}
                    />
                  </div>
                </div>
              </div>

              <div className="member-cert-contents">
                <div className="member-cert-table">
                  <div className="member-details-verify-row head">
                    <div className="member-card-label">Account Details</div>
                    <div></div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">Updated Email Address</div>
                    <div>
                      {memberData?.memberDetails?.updatedEmailAddress ? (
                        <VerifiedGreenIcon />
                      ) : (
                        <>{"-"}</>
                      )}
                    </div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">Updated Mobile Number</div>
                    <div>
                      {memberData?.memberDetails?.updatedMobileNumber ? (
                        <VerifiedGreenIcon />
                      ) : (
                        <>{"-"}</>
                      )}
                    </div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">Facial Recognition</div>
                    <div>
                      {memberData?.memberDetails?.hasFaceBio ? (
                        <VerifiedGreenIcon />
                      ) : (
                        <strong>{"-"}</strong>
                      )}
                    </div>
                  </div>
                  <div className="member-details-verify-row">
                    <div className="member-card-label">E-signature</div>
                    <div>
                      {memberData?.memberDetails?.hasEsignature ? (
                        <VerifiedGreenIcon />
                      ) : (
                        <>{"-"}</>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
            )}
            <div className="member-cert-footer">
              <div className="mc-footer-contact">
                Need help? Please contact: mediflex_contactus@medilink.ph
              </div>
              <SiteLogo className="member-cert-logo small-size" />
            </div>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default MemberCertificate;
