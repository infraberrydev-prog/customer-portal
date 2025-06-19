import "./MemberInfo.scss";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useBreakpoint } from "utils/global";
import { useReimbursementRequestInfoStore } from "../../useReimbursmentRequestInfoStore";
import {
  formatToTitleCase,
  formatToTitleCaseExtensionName,
} from "utils/lib/common";

const MemberInfo = ({ type }: { type: string }) => {
  const { reimbursementConfirmDetailsInfo } =
    useReimbursementRequestInfoStore();
  const breakpoint = useBreakpoint();
  const member =
    reimbursementConfirmDetailsInfo &&
    reimbursementConfirmDetailsInfo.memberInformation;
  const card =
    reimbursementConfirmDetailsInfo &&
    reimbursementConfirmDetailsInfo.cardInformation;

  if (type === "member") {
    return (
      <div className={`member-info ${breakpoint}`}>
        <div className="mn-flex gap-8 confirm-identity-row">
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"First Name"}
            value={formatToTitleCase(member?.firstName)}
          />
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"Middle Name"}
            value={formatToTitleCase(member?.middleName)}
          />
        </div>
        {breakpoint === "laptop" ? (
          <>
            <div className="mn-flex gap-8 confirm-identity-row">
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Last Name"}
                value={formatToTitleCase(member?.lastName)}
              />
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Extension / Suffix"}
                value={formatToTitleCaseExtensionName(member?.suffix)}
              />
            </div>
            <div className="mn-flex gap-8 confirm-identity-row">
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Gender"}
                value={member?.gender === "M" ? "Male" : "Female"}
              />
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Date of Birth"}
                value={member?.dateOfBirth}
              />
            </div>
          </>
        ) : (
          <>
            <div className="mn-flex gap-8 confirm-identity-row">
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Last Name"}
                value={formatToTitleCase(member?.lastName)}
              />
            </div>
            <div className="mn-flex gap-8 confirm-identity-row custom-change">
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Extension / Suffix"}
                value={formatToTitleCaseExtensionName(member?.suffix)}
              />
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Gender"}
                value={member?.gender === "M" ? "Male" : "Female"}
              />
            </div>
            <div className="mn-flex gap-8 confirm-identity-row">
              <MNKeyValuePair
                className="row-item mn-flex gap-8"
                keyText={"Date of Birth"}
                value={member?.dateOfBirth}
              />
            </div>
          </>
        )}
      </div>
    );
  } else if (type === "card") {
    return (
      <div className={`card-info ${breakpoint}`}>
        <div className="mn-flex gap-8 confirm-identity-row">
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"Policy Number"}
            value={card?.policyNumber}
          />
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"HMO Card Number"}
            value={card?.cardNumber}
          />
        </div>
        <div className="mn-flex gap-8 confirm-identity-row">
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"Plan"}
            value={formatToTitleCase(card?.planType)}
          />
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"Account Type"}
            value={formatToTitleCase(card?.accountType)}
          />
        </div>
        {card?.accountType === "Dependent" && (
          <div className="mn-flex gap-8 confirm-identity-row">
            <MNKeyValuePair
              className="row-item mn-flex gap-8"
              keyText={"Principal"}
              value={formatToTitleCase(card?.principalAccount)}
            />
          </div>
        )}
        <div className="mn-flex gap-8 confirm-identity-row">
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"Mobile Number"}
            value={card?.mobileNumber}
          />
          <MNKeyValuePair
            className="row-item mn-flex gap-8"
            keyText={"Email Address"}
            value={card?.emailAddress}
          />
        </div>
      </div>
    );
  }
};

export default MemberInfo;
