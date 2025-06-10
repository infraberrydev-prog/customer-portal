import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import { CARD_FIELDS } from "../../dummy";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useBreakpoint } from "utils/global";

interface CardInformationProp {
  updateSwiperHeight?: () => void;
}

const CardInformation = ({ updateSwiperHeight }: CardInformationProp) => {
  const { confirmDetailsInfo } = useLoaRequestInfoStore();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };

  const renderCardFields = () => {
    if (!confirmDetailsInfo) return null;

    if (isMobile) {
      return CARD_FIELDS.map((field, index) => (
        <MNKeyValuePair
          key={index}
          className="row-item mn-flex gap-8"
          keyText={field.keyText}
          value={formatValue(confirmDetailsInfo[field.field])}
          useCustomStyle={true}
        />
      ));
    }

    return CARD_FIELDS.reduce((acc: JSX.Element[], field, index) => {
      if (index % 2 === 0) {
        const nextField = CARD_FIELDS[index + 1];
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
        title="Card Information"
        defaultOpen={true}
        updateSwiperHeight={updateSwiperHeight}
      >
        <div className="mn-flex gap-16 column">
          {confirmDetailsInfo ? renderCardFields() : "No details available"}
        </div>
      </MNAccordionWrapper>
    </div>
  );
};

export default CardInformation;
