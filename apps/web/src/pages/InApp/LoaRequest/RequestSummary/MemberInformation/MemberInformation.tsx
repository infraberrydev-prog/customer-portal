import MNAccordionWrapper from "components/MNAccordionWrapper/MNAccordionWrapper";
import { useLoaRequestInfoStore } from "../../useLoaRequestInfoStore";
import { MEMBER_FIELDS } from "../../dummy";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";


const MemberInformation = () => {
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
                    className="row-item"
                    keyText={MEMBER_FIELDS[index].keyText}
                    value={formatValue(confirmDetailsInfo[MEMBER_FIELDS[index].field])}
                  />
                  <MNKeyValuePair
                    className="row-item"
                    keyText={MEMBER_FIELDS[index + 1].keyText}
                    value={formatValue(confirmDetailsInfo.suffix)}
                  />
                </div>
              );
              currentIndex += 2;
            } else if (!field.group) {
              acc.push(
                <MNKeyValuePair
                  key={index}
                  className="row-item"
                  keyText={field.keyText}
                  value={formatValue(confirmDetailsInfo[field.field])}
                />
              );
              currentIndex++;
            }
            return acc;
          }, []);
        };
    return(
        <div className="mn-flex gap-16 column">
        <MNAccordionWrapper title="Member Information" defaultOpen={true}>
        <div className="mn-flex gap-16 column">
          {confirmDetailsInfo ? renderFields() : "No details available"}
        </div>
        </MNAccordionWrapper>
        </div>
    );
}

export default MemberInformation;