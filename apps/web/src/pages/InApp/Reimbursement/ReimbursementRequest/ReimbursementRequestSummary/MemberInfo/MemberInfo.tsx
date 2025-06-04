import "./MemberInfo.scss";
import { iReimbursementMemberDetails, MEMBER_FIELDS } from "../../dummy";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";

const MemberInfo = ({
  memberDetails,
  type,
 }:{
  memberDetails: iReimbursementMemberDetails,
  type: string,
}) => {
  const formatValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined || value === "") {
      return "N/A";
    }
    return String(value);
  };
  const filteredFields = MEMBER_FIELDS.filter(field => field.group === type);

  return filteredFields.reduce((acc: JSX.Element[], field, index, array) => {
    if ((index > 0 && array[index - 1]?.row === "yes" && array[index]?.row === "yes")) {
      return acc;
    }
    if (field.row === "yes" && index + 1 < array.length && array[index + 1].row === "yes") {
      acc.push(
        <div key="member-row" className="mn-flex gap-8 confirm-identity-row">
          <MNKeyValuePair
            className={`row-item mn-flex gap-8 
                        ${formatValue(memberDetails[array[index].field]) === "N/A" 
                          ? "na-text" : ""}`}
            keyText={MEMBER_FIELDS[index].keyText}
            value={formatValue(memberDetails[array[index].field])}
            useCustomStyle={true}
          />
          <MNKeyValuePair
            className={`row-item mn-flex gap-8 
                        ${formatValue(memberDetails[array[index + 1].field]) === "N/A" 
                          ? "na-text" : ""}`}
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
                      ${formatValue(memberDetails[field.field]) === "N/A" 
                        ? "na-text" : ""}`}
          keyText={field.keyText}
          value={formatValue(memberDetails[field.field])}
          useCustomStyle={true}
        />
      );
    }
    return acc;
  }, []);
}

export default MemberInfo;