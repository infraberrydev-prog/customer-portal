import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import { MEMBER_FIELDS } from "../../dummy";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

interface MemberInformationProp {
  updateSwiperHeight?: () => void;
}

const MemberInformation = ({ updateSwiperHeight }: MemberInformationProp) => {
  const { confirmDetailsInfo } = useLoaRequestInfoStore();
  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };

  const renderFields = () => {
    let currentIndex = 0;

    if (!confirmDetailsInfo) return null;

    return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (field.group === "special" && currentIndex === 2) {
        acc.push(
          <div key="special-row" className="mn-flex gap-8 confirm-identity-row">
            <MNKeyValuePair
              className="row-item mn-flex gap-8"
              keyText={MEMBER_FIELDS[index].keyText}
              value={formatValue(
                confirmDetailsInfo[MEMBER_FIELDS[index].field]
              )}
              useCustomStyle={true}
            />
            <MNKeyValuePair
              className="row-item mn-flex gap-8"
              keyText={MEMBER_FIELDS[index + 1].keyText}
              value={formatValue(confirmDetailsInfo.suffix)}
              useCustomStyle={true}
            />
          </div>
        );
        currentIndex += 2;
      } else if (!field.group) {
        acc.push(
          <MNKeyValuePair
            key={index}
            className="row-item mn-flex gap-8"
            keyText={field.keyText}
            value={formatValue(confirmDetailsInfo[field.field])}
            useCustomStyle={true}
          />
        );
        currentIndex++;
      }
      return acc;
    }, []);
  };
  return (
    <div className="mn-flex gap-16 column">
      <MNAccordionWrapper
        title="Member Information"
        defaultOpen={true}
        updateSwiperHeight={updateSwiperHeight}
      >
        <div className="mn-flex gap-16 column">
          {confirmDetailsInfo ? renderFields() : "No details available"}
        </div>
      </MNAccordionWrapper>
    </div>
  );
};

export default MemberInformation;
