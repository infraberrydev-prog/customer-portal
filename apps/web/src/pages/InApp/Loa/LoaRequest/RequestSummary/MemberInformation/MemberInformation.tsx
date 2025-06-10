import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import { MEMBER_FIELDS } from "../../dummy";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useBreakpoint } from "utils/global";

interface MemberInformationProp {
  updateSwiperHeight?: () => void;
}

const MemberInformation = ({ updateSwiperHeight }: MemberInformationProp) => {
  const { confirmDetailsInfo } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };

  const renderMemberFields = () => {
    if (!confirmDetailsInfo) return null;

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
                  value={formatValue(confirmDetailsInfo[field.field])}
                  useCustomStyle={true}
                />
                <MNKeyValuePair
                  className="row-item mn-flex gap-8"
                  keyText={nextField.keyText}
                  value={formatValue(confirmDetailsInfo[nextField.field])}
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
              value={formatValue(confirmDetailsInfo[field.field])}
              useCustomStyle={true}
            />
          );
        }
        return acc;
      }, []);
    }

    return MEMBER_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (index % 2 === 0) {
        const nextField = MEMBER_FIELDS[index + 1];
        acc.push(
          <div key={`row-${index}`} className="mn-flex row between">
            <MNKeyValuePair
              className="custom-item mn-flex"
              keyText={field.keyText}
              value={formatValue(confirmDetailsInfo[field.field])}
              useCustomStyle={true}
            />
            {nextField && (
              <MNKeyValuePair
                className="custom-item mn-flex"
                keyText={nextField.keyText}
                value={formatValue(confirmDetailsInfo[nextField.field])}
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
    <div className="mn-flex gap-16 column">
      <MNAccordionWrapper
        title="Member Information"
        defaultOpen={true}
        updateSwiperHeight={updateSwiperHeight}
      >
        <div className="mn-flex gap-16 column">
          {confirmDetailsInfo ? renderMemberFields() : "No details available"}
        </div>
      </MNAccordionWrapper>
    </div>
  );
};

export default MemberInformation;
