import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import "./LoaRequestInformation.scss";
import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import dayjs from "dayjs";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";

interface LoaRequestInfoProp {
  updateSwiperHeight?: () => void;
}

const LoaRequestInformation = ({ updateSwiperHeight }: LoaRequestInfoProp) => {
  const { loaRequestInfo } = useLoaRequestInfoStore();

  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };

  const temporaryFormatDate = (date: string | Date | number): string => {
    return dayjs(date).format("DD-MMM-YYYY").toUpperCase();
  };

  const renderLoaRequestInfo = () => {
    if (!loaRequestInfo) return null;

    const loaFields = [
      { keyText: "Hospital Name", value: loaRequestInfo.hospitalName },
      { keyText: "Specialization", value: loaRequestInfo.specialization },
      {
        keyText: "Requesting Doctor",
        value: loaRequestInfo.requestingDoctor,
      },
      {
        keyText: "Date of Availment",
        value: temporaryFormatDate(loaRequestInfo.dateOfAvailment),
      },
      { keyText: "Chief Complaint", value: loaRequestInfo.chiefComplaint },
    ];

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

  return (
    <div className="mn-flex gap-16 column">
      <MNAccordionWrapper
        title="LOA Request Information"
        defaultOpen={true}
        updateSwiperHeight={updateSwiperHeight}
      >
        <div className="mn-flex gap-16 column">
          {loaRequestInfo
            ? renderLoaRequestInfo()
            : "No request information available"}
        </div>
      </MNAccordionWrapper>
    </div>
  );
};

export default LoaRequestInformation;
