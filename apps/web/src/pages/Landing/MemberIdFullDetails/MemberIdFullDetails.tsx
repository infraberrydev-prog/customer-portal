import "./MemberIdFullDetails.scss";
import { FC, memo, useMemo, useState } from "react";
import MemberIdVerification from "./MemberIdVerification";
import {
  IonContent,
  IonIcon,
  IonLabel,
  IonPage,
  IonSpinner,
} from "@ionic/react";
import MemberCard, { iDependentMemberCardProps } from "./MemberCard/MemberCard";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { CardLogo, MediflexSmallLogo, MediflexWatermark } from "assets/index";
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

interface iMemberIdFullDetailsProps {}

const MemberIdFullDetails: FC<iMemberIdFullDetailsProps> = () => {
  const breakpoint = useBreakpoint();
  const { dependentToken } = useParams();
  const [isVerified, setIsVerified] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [dependentData, setDependentData] = useState<iDependentMemberCardProps>(
    {} as iDependentMemberCardProps
  );

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const maskNumber = (text: string) => {
    return text.replace(
      /(\d{4})[- ]?(\d{4})[- ]?(\d{4})[- ]?/,
      "**** **** **** "
    );
  };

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
      console.log("DOB validation success:", data);
      setDependentData({ dependentData: data });
      setIsVerified(true);
    },
    onError: (error) => {
      console.error("DOB validation failed:", error);
      showToast("error", { message: getApiErrorMsg(error as AxiosError) });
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
                      <MemberCard
                        dependentData={dependentData?.dependentData}
                      />
                    )}
                  </div>
                  <div className="digital-id-container id-details">
                    <IonLabel className="title-label">
                      Digital ID Details
                    </IonLabel>
                    <div className={`id-content ${breakpoint}`}>
                      <div className={`mn-vmc-details-main-bg `}>
                        <div className="mn-vmc-details-cntr id-details-content-container">
                          <div className={`mn-vmc-bg-pattern`} />
                          <div className="mn-vmc-details-header">
                            {/* TODO: Fetch dependentData?.logoUrl */}
                            {/* {data && data?.logoUrl && (
              <IonImg
                className="mn-vmc-img-company"
                src={dependentData?.dependentData?.logoUrl}
              />
            )} */}
                            <CardLogo className="mdeflex-img-company placeholder" />
                            <div className="mn-vmc-card-info-content">
                              <div className="photo-cntr">
                                {/* TODO: Fetch dependentData?.faceUrl */}
                                {/* {dependentData?.dependentData?.faceUrl ? (
                  <IonImg
                    className="mn-vmc-img-photo"
                    src={dependentData?.dependentData?.faceUrl}
                  />
                ) : (
                  <IonIcon
                    icon={personCircleOutline}
                    className="mn-vmc-img-photo"
                    style={{ color: "#DCDEE2" }}
                  />
                )} */}
                                <IonIcon
                                  icon={personCircleOutline}
                                  className="mn-vmc-img-photo"
                                  style={{ color: "#DCDEE2" }}
                                />
                                <MediflexWatermark className="mn-vmc-watermark" />
                              </div>
                              <div className="mn-vmc-card-info">
                                <div className="mn-vmc-personal-card-info">
                                  <IonLabel className="mn-vmc-member-name">
                                    {dependentData?.dependentData?.name}
                                  </IonLabel>
                                  <IonLabel className="mn-vmc-member-id">
                                    <span>
                                      {isVisible
                                        ? dependentData?.dependentData
                                            ?.card_number
                                        : maskNumber(
                                            String(
                                              dependentData?.dependentData
                                                ?.card_number
                                            )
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
                            <div className="mn-flex wrap fields">
                              <KeyValuePair
                                keyText="Account Number"
                                value={
                                  dependentData?.dependentData
                                    ?.account_number || "N/A"
                                }
                              />
                            </div>

                            <div className="mn-flex wrap fields">
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Coverage Start Date"
                                  value={
                                    dependentData?.dependentData
                                      ?.coverage_start_date || "N/A"
                                  }
                                />
                              </div>
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Coverage End Date"
                                  value={
                                    dependentData?.dependentData
                                      ?.coverage_end_date || "N/A"
                                  }
                                />
                              </div>
                            </div>

                            <div className="mn-flex wrap fields">
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Plan Type"
                                  value={
                                    dependentData?.dependentData?.plan_type ||
                                    "N/A"
                                  }
                                />
                              </div>
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Maximum Coverage Limit"
                                  value={
                                    dependentData?.dependentData
                                      ?.max_coverage_limit || "N/A"
                                  }
                                />
                              </div>
                            </div>

                            <div className="mn-flex wrap fields">
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Account Type"
                                  value={
                                    dependentData?.dependentData
                                      ?.account_type || "N/A"
                                  }
                                />
                              </div>
                              <div className="col-6">
                                <KeyValuePair
                                  keyText="Relationship"
                                  value={
                                    dependentData?.dependentData
                                      ?.relationship || "N/A"
                                  }
                                />
                              </div>
                            </div>
                          </div>

                          <div className="mn-vmc-details-footer">
                            <MediflexSmallLogo className="verified-icon" />
                            <IonLabel className="mn-vmc-member-id-label">
                              <span className="mn-vmc-label">Date Issued</span>
                              {/* TODO: Fetch dateIssue once BE is complete */}
                              {/* {`${dayjs(dependentData?.dependentData?.dateIssued).format(DEFAULT_DATE_FORMAT)}`} */}
                              01-01-2025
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
                    console.log("dobCode", dobCode);
                    birthdayValidationMutation.mutate(dobCode);
                  }}
                />
              )}
            </>
          )
        )}
      </>
    );
  }, [isLoading, isError, error, isVerified, dependentData]);

  return (
    <IonPage className="landing-page">
      <IonContent scrollY={true} scrollEvents={true}>
        <div className="full-details-container">{renderCardDetails}</div>
      </IonContent>
    </IonPage>
  );
};

export default memo(MemberIdFullDetails);
