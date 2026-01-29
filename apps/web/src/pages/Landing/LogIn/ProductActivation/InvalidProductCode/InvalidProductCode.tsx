import "./InvalidProductCode.scss";
import { FailedIcon } from "assets/index";

const InvalidProductCode = () => {

  return (
    <div className="invalid-product-code-cntnr"> 
      <div className="form-title-desc dark">
        <FailedIcon />
        <div className="form-title">{`Invalid Product Code`}</div>
        <div className="form-desc"> This product can’t be activated because it’s already active or has expired. </div>
        <div className="form-desc"> Need help?  Don’t hesitate to reach out to our support team at 
          <span className="email"> customerservice@mediflex.ph</span> 
        </div>
      </div>
    </div>
  );
};

export default InvalidProductCode;
