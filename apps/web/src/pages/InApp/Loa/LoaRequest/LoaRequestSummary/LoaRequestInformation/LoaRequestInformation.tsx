import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./LoaRequestInformation.scss";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
// import dayjs from "dayjs";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import MNPreviewFile from "components/MNPreviewFile/MNPreviewFile";

interface LoaRequestInfoProp {
  updateSwiperHeight?: () => void;
}

const LoaRequestInformation = ({ updateSwiperHeight }: LoaRequestInfoProp) => {
  const { loaRequestInfo, loaRequestType } = useLoaRequestInfoStore();

  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };

  // const temporaryFormatDate = (date: string | Date | number): string => {
  //   return dayjs(date).format("DD-MMM-YYYY").toUpperCase();
  // };

  const renderLoaRequestInfo = () => {
    if (!loaRequestInfo) return null;

    const loaFieldsConsult = [
      { keyText: "Hospital Name", value: loaRequestInfo.hospitalName },
      {
        keyText: "Doctor's Specialization",
        value: loaRequestInfo.specialization,
      },
      {
        keyText: "Physician",
        value: "DR. " + loaRequestInfo.physician,
      },
      // {
      //   keyText: "Expected Date of Availment",
      //   value: temporaryFormatDate(loaRequestInfo.dateOfAvailment),
      // },
      { keyText: "Chief Complaint", value: loaRequestInfo.chiefComplaint },
    ];

    const procedureFields = [
      { keyText: "Procedure", value: loaRequestInfo.procedure },
    ];

    const loaFields =
      loaRequestType?.name?.toLowerCase() === "procedure"
        ? [...loaFieldsConsult, ...procedureFields]
        : loaFieldsConsult;

    return loaFields.map((field, index) => (
      <MNKeyValuePair
        key={index}
        className="row-item mn-flex gap-8"
        keyText={field.keyText}
        value={formatValue(field.value)}
        useCustomStyle={true}
      />
    ));
  };

  const renderDocuments = () => {
    if (!loaRequestInfo?.documents?.length) return "No documents uploaded";

    return (
      <div className="mn-flex column gap-8">
        {loaRequestInfo.documents.map((file: File, index: number) => (
          <MNPreviewFile key={index} file={file} showPreviewButton={true} />
        ))}
      </div>
    );
  };

  return (
    <div className="mn-flex gap-16 column loa-request-info">
      <MNAccordionWrapper
        title="LOA Request Information"
        defaultOpen={false}
        updateSwiperHeight={updateSwiperHeight}
      >
        <div className="mn-flex gap-16 column">
          {loaRequestInfo
            ? renderLoaRequestInfo()
            : "No request information available"}
          {loaRequestType?.name?.toLowerCase() === "procedure" && (
            <MNKeyValuePair
              className="mn-flex gap-8 custom-item"
              keyText={"Uploaded Documents"}
              useCustomStyle={true}
              value={renderDocuments()}
            />
          )}
        </div>
      </MNAccordionWrapper>
    </div>
  );
};

export default LoaRequestInformation;
