import "./MemberIdFullDetails.scss";
import { FC, memo, useMemo, useState } from "react";
import MemberIdVerification from "./MemberIdVerification";
import {
  IonContent,
  IonIcon,
  IonImg,
  IonLabel,
  IonPage,
  IonSpinner,
} from "@ionic/react";
import MemberCard, { iDependentMemberCardProps } from "./MemberCard/MemberCard";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { MedilinkSmallLogo, MediflexWatermark } from "assets/index";
import { eyeOffOutline, eyeOutline, personCircleOutline } from "ionicons/icons";
import { KeyValuePair } from "pages/InApp/KonsultaProfile/KeyValuePair/KeyValuePair";
import { useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  dependentIdValidateBirthday,
  dependentIdValidateToken,
} from "services/dependentId";
import { useMNDisplayError } from "../../../utils/hooks/useMNDisplayError";
import { showToast } from "../../../components/MNToastMessage/MNToastMessage";
import { AxiosError } from "axios";
import { DEFAULT_DATE_FORMAT } from "../../../utils/lib/validations";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
// import { useSubdomainStore } from "../LogIn/useSubdomainStore";
import {
  maskNumber,
  formatCardNumber,
  formatToTitleCase,
} from "../../../utils/lib/common";
import { useMNDialogStore } from "components/MNDialog/store";
import WarningLogOut, { sessionTimeOut } from "routes/WarningLogOut";
import { IS_DEMO } from "types/Global/constants";

interface iMemberIdFullDetailsProps {}

const MemberIdFullDetails: FC<iMemberIdFullDetailsProps> = () => {
  const breakpoint = useBreakpoint();
  // const { isOona } = useSubdomainStore();
  const { dependentToken } = useParams();
  const [isVerified, setIsVerified] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [dependentData, setDependentData] =
    useState<iDependentMemberCardProps | null>(null);
  const { showDialog } = useMNDialogStore();

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  // const maskNumber = (text: string) => {
  //   return text.replace(
  //     /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
  //     "**** **** **** "
  //   );
  // };

  const {
    data: respValidateData,
    isError,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["VALIDATE_VIEW_TOKEN", dependentToken],
    queryFn: async () => {
      if (!dependentToken) return;
      const resp = await dependentIdValidateToken(dependentToken);
      return resp;
    },
    refetchOnWindowFocus: false,
    retry: 1,
  });

  console.log("respValidateData --- ", respValidateData, isError);

  const birthdayValidationMutation = useMutation({
    mutationFn: (dobCode: string) =>
      dependentIdValidateBirthday(dobCode, String(dependentToken)),
    onSuccess: (data) => {
      // console.log("DOB validation success:", data);
      setDependentData(data);
      setIsVerified(true);
    },
    onError: (error) => {
      // console.error("DOB validation failed:", error);
      const respError = (error as unknown as AxiosError).response?.data as {
        message: string;
        statusCode: number;
      };
      if (respError.statusCode === 440) {
        showDialog({
          dialogComponent: (
            <WarningLogOut
              title={sessionTimeOut.title}
              label={sessionTimeOut.label}
            />
          ),
          hideCloseBtn: true,
        });
      } else {
        showToast("error", { message: getApiErrorMsg(error as AxiosError) });
      }
    },
  });

  useMNDisplayError({
    isError,
    error,
    callBackFn: () => {
      showToast("error", { message: "Invalid access" });
    },
  });

  const renderCardDetails = useMemo(() => {
    // console.log("dependentData ---- ", dependentData);
    return (
      <>
        {isLoading && (
          <div className="dc-content-loading">
            <IonSpinner color="primary" />
          </div>
        )}
        {isError ? (
          <>Not Allowed</>
        ) : (
          !isLoading && (
            <>
              {isVerified ? (
                <>
                  <div className="digital-id-container">
                    <IonLabel className="title-label">Digital ID</IonLabel>
                    {dependentData && (
                      <MemberCard dependentData={dependentData} />
                    )}
                  </div>
                  <div className="digital-id-container id-details">
                    <IonLabel className="title-label">
                      Digital ID Details
                    </IonLabel>
                    <div className={`id-content ${breakpoint}`}>
                      <div className={`mn-vmc-details-main-bg`}>
                        <div className="mn-vmc-details-cntr id-details-content-container">
                          <div className={`mn-vmc-bg-pattern`} />
                          <div className="mn-vmc-details-header">
                            <div className="photo-cntr">
                              {/* TODO: Fetch dependentData?.faceUrl */}
                              {dependentData?.faceUrl ? (
                                <IonImg
                                  className="mn-vmc-img-photo"
                                  src={dependentData?.faceUrl}
                                />
                              ) : (
                                <IonIcon
                                  icon={personCircleOutline}
                                  className="mn-vmc-img-photo"
                                  style={{ color: "#DCDEE2" }}
                                />
                              )}
                              <MediflexWatermark className="mn-vmc-watermark" />
                            </div>
                            <div className="mn-vmc-card-info-content">
                              <div className="mn-vmc-card-info">
                                <div className="mn-vmc-personal-card-info">
                                  <IonLabel className="mn-full-vmc-member-name">
                                    {dependentData?.name}
                                  </IonLabel>
                                  <IonLabel className="mn-vmc-member-id">
                                    <span>
                                      {isVisible
                                        ? formatCardNumber(
                                            dependentData?.card_number
                                          )
                                        : maskNumber(
                                            String(dependentData?.card_number)
                                          )}
                                    </span>

                                    <IonIcon
                                      className="mn-vmc-member-eye-icon"
                                      onClick={toggleVisibility}
                                      icon={
                                        isVisible ? eyeOutline : eyeOffOutline
                                      }
                                    />
                                  </IonLabel>
                                  <IonLabel className="mn-vmc-member-id-label">
                                    Card Number
                                  </IonLabel>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mn-vmc-details-body">
                            <IonLabel className="mn-vmc-label bold">
                              Benefits Information
                            </IonLabel>
                            <div className="mn-flex wrap fields">
                              <KeyValuePair
                                keyText={
                                  dependentData?.type === "OONA" || IS_DEMO
                                    ? "Policy Number"
                                    : "Account Number"
                                }
                                value={
                                  dependentData?.type === "OONA" || IS_DEMO
                                    ? dependentData?.policyNumber || "-"
                                    : dependentData?.account_number || "N/A"
                                }
                              />
                            </div>

                            <div className="mn-flex wrap fields">
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Coverage Start Date"
                                  value={
                                    dependentData?.coverage_start_date || "N/A"
                                  }
                                />
                              </div>
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Coverage End Date"
                                  value={
                                    dependentData?.coverage_end_date || "N/A"
                                  }
                                />
                              </div>
                            </div>

                            <div className="mn-flex wrap fields">
                              <div
                                className={
                                  dependentData?.type === "OONA"
                                    ? "col-12"
                                    : "col-6"
                                }
                              >
                                <KeyValuePair
                                  keyText={
                                    dependentData?.type === "OONA"
                                      ? "Plan"
                                      : "Plan Type"
                                  }
                                  value={
                                    dependentData?.plan?.description || "N/A"
                                  }
                                />
                              </div>
                              {dependentData?.type !== "OONA" && (
                                <div className="col-6">
                                  <KeyValuePair
                                    keyText="Maximum Coverage Limit"
                                    value={
                                      dependentData?.max_coverage_limit !==
                                        undefined &&
                                      dependentData?.max_coverage_limit !== null
                                        ? // TODO: PHILG-5225 - BE should give currency
                                          dependentData.max_coverage_limit
                                        : "N/A"
                                    }
                                  />
                                </div>
                              )}
                            </div>
                            {dependentData?.type === "OONA" && (
                              <div className="mn-flex wrap fields">
                                <KeyValuePair
                                  keyText="Add-On"
                                  value={dependentData?.plan?.addOn || "-"}
                                />
                              </div>
                            )}

                            <div className="mn-flex wrap fields">
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Account Type"
                                  value={dependentData?.account_type || "N/A"}
                                />
                              </div>
                              {dependentData?.type !== "OONA" ? (
                                <div className="col-6">
                                  <KeyValuePair
                                    keyText="Relationship"
                                    value={dependentData?.relationship || "N/A"}
                                  />
                                </div>
                              ) : (
                                <div className="col-6">
                                  <KeyValuePair
                                    keyText="Maximum Coverage Limit"
                                    value={
                                      dependentData?.max_coverage_limit !==
                                        undefined &&
                                      dependentData?.max_coverage_limit !== null
                                        ? dependentData.max_coverage_limit
                                        : "N/A"
                                    }
                                  />
                                </div>
                              )}
                            </div>
                            {dependentData?.type === "OONA" && (
                              <div className="mn-flex wrap fields">
                                <div className="col-6 no-ellipsis">
                                  <KeyValuePair
                                    keyText="Principal Account"
                                    className="principal-name"
                                    value={
                                      formatToTitleCase(
                                        dependentData?.principalName
                                      ) || "N/A"
                                    }
                                  />
                                </div>
                                <div className="col-6">
                                  <KeyValuePair
                                    keyText="Relationship"
                                    value={dependentData?.relationship || "N/A"}
                                  />
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="mn-vmc-details-footer">
                            <MedilinkSmallLogo className="verified-icon" />
                            <IonLabel className="mn-vmc-member-id-label">
                              <span className="mn-vmc-label">Date Issued</span>
                              {`${
                                dependentData &&
                                !isEmpty(dependentData?.dateIssued)
                                  ? dayjs(dependentData?.dateIssued).format(
                                      DEFAULT_DATE_FORMAT
                                    )
                                  : "-"
                              }`}
                            </IonLabel>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <MemberIdVerification
                  handleSubmitOTP={(dobCode) => {
                    // console.log("dobCode", dobCode);
                    birthdayValidationMutation.mutate(dobCode);
                  }}
                />
              )}
            </>
          )
        )}
      </>
    );
  }, [isLoading, isError, error, isVerified, dependentData, isVisible]);

  return (
    <IonPage className="landing-page">
      <IonContent scrollY={true} scrollEvents={true}>
        <div className="full-details-container">{renderCardDetails}</div>
      </IonContent>
    </IonPage>
  );
};

export default memo(MemberIdFullDetails);
