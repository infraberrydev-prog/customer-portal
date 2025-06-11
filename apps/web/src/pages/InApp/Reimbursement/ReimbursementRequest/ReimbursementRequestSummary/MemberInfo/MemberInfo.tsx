import "./MemberInfo.scss";
import { iReimbursementMemberDetails, MEMBER_FIELDS } from "../../dummy";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useBreakpoint } from "utils/global";

const MemberInfo = ({
  memberDetails,
  type,
}: {
  memberDetails: iReimbursementMemberDetails;
  type: string;
}) => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";

  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined || value === "") {
      return "N/A";
    }
    return String(value);
  };
  const filteredFields = MEMBER_FIELDS.filter((field) => field.group === type);

  if (isMobile) {
    return filteredFields.reduce((acc: JSX.Element[], field, index, array) => {
      if (
        index > 0 &&
        array[index - 1]?.row === "yes" &&
        array[index]?.row === "yes"
      ) {
        return acc;
      }
      if (
        field.row === "yes" &&
        index + 1 < array.length &&
        array[index + 1].row === "yes"
      ) {
        acc.push(
          <div key="member-row" className="mn-flex gap-8 confirm-identity-row">
            <MNKeyValuePair
              className={`row-item mn-flex gap-8 
                        ${
                          formatValue(memberDetails[array[index].field]) ===
                          "N/A"
                            ? "na-text"
                            : ""
                        }`}
              keyText={MEMBER_FIELDS[index].keyText}
              value={formatValue(memberDetails[array[index].field])}
              useCustomStyle={true}
            />
            <MNKeyValuePair
              className={`row-item mn-flex gap-8 
                        ${
                          formatValue(memberDetails[array[index + 1].field]) ===
                          "N/A"
                            ? "na-text"
                            : ""
                        }`}
              keyText={MEMBER_FIELDS[index + 1].keyText}
              value={formatValue(memberDetails[array[index + 1].field])}
              useCustomStyle={true}
            />
          </div>
        );
      } else if (!field.row) {
        acc.push(
          <MNKeyValuePair
            key={index}
            className={`row-item mn-flex gap-8 
                      ${
                        formatValue(memberDetails[field.field]) === "N/A"
                          ? "na-text"
                          : ""
                      }`}
            keyText={field.keyText}
            value={formatValue(memberDetails[field.field])}
            useCustomStyle={true}
          />
        );
      }
      return acc;
    }, []);
  }

  return filteredFields.reduce((acc: JSX.Element[], field, index) => {
    if (index % 2 === 0) {
      const nextField = filteredFields[index + 1];
      acc.push(
        <div key={`row-${index}`} className="mn-flex row between">
          <MNKeyValuePair
            className={`custom-item mn-flex ${
              formatValue(memberDetails[field.field]) === "N/A" ? "na-text" : ""
            }`}
            keyText={field.keyText}
            value={formatValue(memberDetails[field.field])}
            useCustomStyle={true}
          />
          {nextField && (
            <MNKeyValuePair
              className={`custom-item mn-flex ${
                formatValue(memberDetails[nextField.field]) === "N/A"
                  ? "na-text"
                  : ""
              }`}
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

export default MemberInfo;
