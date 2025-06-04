import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import { CARD_FIELDS} from "../../dummy";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

interface CardInformationProp {
  updateSwiperHeight?: () => void;
}

const CardInformation = ({ updateSwiperHeight }: CardInformationProp) => {
  const { confirmDetailsInfo } = useLoaRequestInfoStore();
  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined) return "";
    return String(value);
  };

  const renderCardFields = () => {
    if (!confirmDetailsInfo) return null;
  
        return CARD_FIELDS.map((field, index) => (
          <MNKeyValuePair
            key={index}
            className="row-item mn-flex gap-8"
            keyText={field.keyText}
            value={formatValue(confirmDetailsInfo[field.field])}
            useCustomStyle={true}
          />
        ));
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
