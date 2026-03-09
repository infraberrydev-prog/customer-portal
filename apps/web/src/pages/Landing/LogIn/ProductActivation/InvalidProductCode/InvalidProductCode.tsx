import "./InvalidProductCode.scss";
import { FailedIcon } from "assets/index";
import { useMNDialogStore } from "components/MNDialog/store";
import { MNButton } from "components/MNButton/MNButton";

const InvalidProductCode = ({ type="login" }:{ type?: string; }) => {
  const { hideDialog } = useMNDialogStore();

  return (
    <div className={`invalid-product-code-cntnr ${type}`}> 
      <div className="form-title-desc dark">
        <FailedIcon />
        <div className="form-title">{`Invalid Product Code`}</div>
        { type === "login" ? (
          <div className="form-desc"> This product can’t be activated because it has expired. </div>
        ):(
          <div className="form-desc"> This product is already in use and can't be activated again. </div>
        )}
        <div className="form-desc"> Need help?  Don’t hesitate to reach out to our support team at 
          <span className="email"> customerservice@mediflex.ph</span> 
        </div>
        { type === "homepage" && 
          <MNButton
            onClick={ hideDialog }
          >
            Okay
          </MNButton>
        }
      </div>
    </div>
  );
};

export default InvalidProductCode;
