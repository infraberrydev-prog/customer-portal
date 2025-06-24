import { useBreakpoint } from "utils/global";
import "./LoaViewDetails.scss";
import { IonIcon, IonLabel } from "@ionic/react";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
// import dayjs from "dayjs";
// import MNPreviewFile from "components/MNPreviewFile/MNPreviewFile";
import {
  CARD_FIELDS,
  dummyMemberDetails,
  MEMBER_FIELDS,
} from "../../LoaRequest/dummy";
import { useLocation } from "react-router-dom";
import MNBackButton from "components/MNBackButton/MNBackButton";
import MNPageNavAnimation from "components/MNPageNavAnimation/MNPageNavAnimation";
import { MNButton } from "components/MNButton/MNButton";
import { DownloadIcon } from "assets/index";
import { eyeOutline } from "ionicons/icons";
// import { useAuthStore } from "stores/global/auth";
import { useQuery } from "@tanstack/react-query";
import { getViewLoaDetails } from "services/loa-reimbursement/loaRequest";
// import { sampleDocuments } from "../../LoaRequest/dummy";


interface LOAViewDetailsProps {
  //   requestType: string;
  requestId: string;
  status: string;
}

const LoaViewDetails: React.FC = () => {
  const breakpoint = useBreakpoint();
  // const { authUser } = useAuthStore();
  const location = useLocation();
  const { requestId, status } = location.state as LOAViewDetailsProps;
  const memberDetails = dummyMemberDetails[0]; // Using first member for example
  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };
  const isMobile = breakpoint !== "laptop";
  // const temporaryFormatDate = (date: string | Date | number): string => {
  //   return dayjs(date).format("DD-MMM-YYYY").toUpperCase();
  // };

  const { 
    data: loaDetails, 
    // isLoading 
  } = useQuery({
    queryKey: ['loaDetails', requestId],
    queryFn: () => 
      getViewLoaDetails({
        // requestorExternalId: authUser?.profile?.id || '',
        // loaId: parseInt(requestId)
        requestorExternalId: "GXwEOgHlB9",
        loaId: parseInt(requestId)
      }),
    // enabled: !!authUser?.profile?.id && !!requestId,
    enabled: true,
  });

  console.log(loaDetails,'himothy')
  console.log(requestId,'huh')


  const renderLoaRequestInfo = () => {
    const loaFieldsConsult = [
      { keyText: "Hospital Name", 
        value: loaDetails?.data?.requestInformation?.hospital?.name || "" 
      },
      {
        keyText: "Doctor's Specialization",
        value: loaDetails?.data?.requestInformation?.specialization || "",
      },
      {
        keyText: "Physician",
        value: loaDetails?.data?.requestInformation?.physician?.name || "",
      },
      // {
      //   keyText: "Expected Date of Availment",
      //   value: "01-JAN-2024",
      // },
      { 
        keyText: "Chief Complaint", 
        value: loaDetails?.data?.requestInformation.chiefComplaint || "" 
      },
      { 
        keyText: "Procedure", 
        value: loaDetails?.data?.requestInformation.procedure.cptDescription || "" 
      },
    ];

    // const procedureFields = [
    //   { keyText: "Procedure", value: "Laboratory Tests" },
    // ];

    //   const loaFields =
    //     loaRequestType?.value === "procedure"
    //       ? [...loaFieldsConsult, ...procedureFields]
    //       : loaFieldsConsult;

    return loaFieldsConsult.map((field, index) => (
      <MNKeyValuePair
        key={index}
        className="row-item mn-flex gap-8"
        keyText={field.keyText}
        value={formatValue(field.value)}
        useCustomStyle={true}
      />
    ));
  };

  // const renderDocuments = () => {
  // //   if (!loaRequestInfo?.documents?.length) return "No documents uploaded";

  //   return (
  //     <div className="mn-flex column gap-8">
  //       {sampleDocuments.documents.map((file: File, index: number) => (
  //         <MNPreviewFile key={index} file={file} showPreviewButton={true} />
  //       ))}
  //     </div>
  //   );
  // };

  const renderMemberFields = () => {
    if (isMobile) {
      return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
        if (field.group === "special") {
          const nextField = MEMBER_FIELDS[index + 1];
          if (nextField?.group === "special") {
            acc.push(
              <div
                key={`special-row-${index}`}
                className="mn-flex gap-8 confirm-identity-row"
              >
                <MNKeyValuePair
                  className="row-item mn-flex gap-8"
                  keyText={field.keyText}
                  value={formatValue(memberDetails[field.field])}
                  useCustomStyle={true}
                />
                <MNKeyValuePair
                  className="row-item mn-flex gap-8"
                  keyText={nextField.keyText}
                  value={formatValue(memberDetails[nextField.field])}
                  useCustomStyle={true}
                />
              </div>
            );
          }
        } else if (!field.group) {
          acc.push(
            <MNKeyValuePair
              key={`field-${index}`}
              className="row-item mn-flex gap-8"
              keyText={field.keyText}
              value={formatValue(memberDetails[field.field])}
              useCustomStyle={true}
            />
          );
        }
        return acc;
      }, []);
    }

    // Laptop view - pair all fields regardless of group
    return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (index % 2 === 0) {
        const nextField = MEMBER_FIELDS[index + 1];
        acc.push(
          <div
            key={`row-${index}`}
            className="mn-flex gap-8 confirm-identity-row"
          >
            <MNKeyValuePair
              className="custom-item mn-flex gap-8"
              keyText={field.keyText}
              value={formatValue(memberDetails[field.field])}
              useCustomStyle={true}
            />
            {nextField && (
              <MNKeyValuePair
                className="custom-item mn-flex gap-8"
                keyText={nextField.keyText}
                value={formatValue(memberDetails[nextField.field])}
                useCustomStyle={true}
              />
            )}
          </div>
        );
      }
      return acc;
    }, []);
  };

  const renderCardFields = () => {
    if (!memberDetails) {
      return (
        <IonLabel className="mn-text">No member details available</IonLabel>
      );
    }

    const formatValue = (value: string | number | null | undefined): string => {
      if (value === null || value === undefined) return "";
      return String(value);
    };

    if (isMobile) {
      return CARD_FIELDS.map((field, index) => (
        <MNKeyValuePair
          key={index}
          className="row-item mn-flex gap-8"
          keyText={field.keyText}
          value={formatValue(memberDetails[field.field])}
          useCustomStyle={true}
        />
      ));
    }

    return CARD_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (index % 2 === 0) {
        const nextField = CARD_FIELDS[index + 1];
        acc.push(
          <div
            key={`row-${index}`}
            className="mn-flex gap-8 confirm-identity-row"
          >
            <MNKeyValuePair
              className="custom-item mn-flex gap-8"
              keyText={field.keyText}
              value={formatValue(memberDetails[field.field])}
              useCustomStyle={true}
            />
            {nextField && (
              <MNKeyValuePair
                className="custom-item mn-flex gap-8"
                keyText={nextField.keyText}
                value={formatValue(memberDetails[nextField.field])}
                useCustomStyle={true}
              />
            )}
          </div>
        );
      }
      return acc;
    }, []);
  };

  return (
    <MNPageNavAnimation>
      <div className={`loa-view-details-container mn-flex column ${breakpoint}`}>
        <MNBackButton label="Back" />
        <div
          className={`loa-view-details-container-page ${breakpoint} mn-flex column gap-16`}
        >
          <div className="loa-view-details-title-desc mn-flex gap-32 dark">
            <div className="mn-flex column gap-8">
              <IonLabel className="loa-view-details-title mn-font-lg bold">
                {" "}
                Procedure #{requestId}{" "}
              </IonLabel>
              {/* <div className={` mn-status-container ${status.toLowerCase()}`}> */}
              <div className={` mn-status-container ${status}`}>
                {status}
              </div>
              {/* <IonLabel className="mn-text description">
                  {" "}
                  Review your LOA request details and submit the request.{" "}
                </IonLabel> */}
            </div>
            <div className="mn-flex column w-full gap-32">
              {/* <div className="loa-request-details-container-title-section">
                  <IonLabel className="loa-request-details-container-title">
                    LOA Request Details
                  </IonLabel>
                </div> */}
              <div className="loa-view-details-container-content mn-flex column gap-16">
                <MNKeyValuePair
                  className="custom-item"
                  keyText={"LOA Request Type"}
                  value={"Outpatient"}
                  useCustomStyle={true}
                />
                <div className="mn-flex column gap-4">
                  <MNKeyValuePair
                    className="custom-item"
                    keyText={"Requested By"}
                    value={loaDetails?.data?.requestedBy.name || "" }
                    useCustomStyle={true}
                  />
                  <IonLabel className="mn-text description">
                  {loaDetails?.data?.requestedBy.memberType || ""} Account
                  </IonLabel>
                </div>
                <MNKeyValuePair
                  className="custom-item"
                  keyText={"Requested Date"}
                  value={loaDetails?.data?.requestedDate || ""}
                  useCustomStyle={true}
                />
                {/* {status.toLowerCase() === "declined" && ( */}
                {status === "declined" && (
                  <MNKeyValuePair
                    className="custom-item"
                    keyText={"Reason for Decline"}
                    value={loaDetails?.data?.statusReason || ""}
                    useCustomStyle={true}
                  />
                )}
                {/* {status.toLowerCase() === "approved" && ( */}
                {status === "approved" && (
                  <div className="mn-flex column gap-8">
                    <IonLabel className="mn-text no-weight-16 medium">
                    You can view your LOA by clicking on the “View LOA” button.
                    </IonLabel>
                    <div className={`mn-flex row gap-4`}>
                      <MNButton
                        // size="medium"
                        color="primary"
                        fill="outline"
                        className={breakpoint}
                        onClick={() => {
                        }}
                      >
                        <IonIcon className="custom-margin" icon={eyeOutline} />
                        <IonLabel className="next-text">View LOA</IonLabel>
                      </MNButton>
                      <MNButton
                        fill="outline"
                        color="primary"
                        className={breakpoint}
                        // size="medium"
                        onClick={() => {
                        }}
                      >
                        <DownloadIcon className="custom-margin custom-style" />
                        <IonLabel className="next-text">Download LOA</IonLabel>
                      </MNButton>
                    </div>
                  </div>
                )}
              </div>
              <div className="mn-flex gap-16 column">
                <MNAccordionWrapper
                  title="LOA Request Information"
                  defaultOpen={false}
                >
                  <div className="mn-flex gap-16 column">
                    {renderLoaRequestInfo()}
                    {/* {loaRequestType?.value === "procedure" && (
                        <MNKeyValuePair
                          className="mn-flex gap-8 custom-item"
                          keyText={"Uploaded Documents"}
                          useCustomStyle={true}
                          value={renderDocuments()}
                        />
                      )} */}
                  </div>
                </MNAccordionWrapper>
                <MNAccordionWrapper
                  title="Member Information"
                  defaultOpen={false}
                >
                  <div className="mn-flex gap-16 column">
                    {renderMemberFields()}
                    {/* {loaRequestType?.value === "procedure" && (
                        <MNKeyValuePair
                          className="mn-flex gap-8 custom-item"
                          keyText={"Uploaded Documents"}
                          useCustomStyle={true}
                          value={renderDocuments()}
                        />
                      )} */}
                  </div>
                </MNAccordionWrapper>
                <MNAccordionWrapper
                  title="Card Information"
                  defaultOpen={false}
                >
                  <div className="mn-flex gap-16 column">
                    {renderCardFields()}
                    {/* {loaRequestType?.value === "procedure" && (
                        <MNKeyValuePair
                          className="mn-flex gap-8 custom-item"
                          keyText={"Uploaded Documents"}
                          useCustomStyle={true}
                          value={renderDocuments()}
                        />
                      )} */}
                  </div>
                </MNAccordionWrapper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default LoaViewDetails;
