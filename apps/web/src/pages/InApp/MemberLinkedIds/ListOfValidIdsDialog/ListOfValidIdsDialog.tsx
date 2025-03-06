import { IonLabel } from "@ionic/react";
import "./ListOfValidIdsDialog.scss";
import { useBreakpoint } from "utils/global";

const ListOfValidIdsDialog = () => {
  const breakpoint = useBreakpoint();

  return (
    <div className={`list-of-valid-ids-dialog ${breakpoint}`}>
      <div className="list-of-valid-ids-container">
        <IonLabel className="list-of-valid-ids-title">
          List Of Valid IDs
        </IonLabel>
        <IonLabel className="list-of-valid-ids-text">
          <div>
            <ul>
              <li>Driver's License</li>
              <li>GSIS e-Card</li>
              <li>Integrated Bar of the Philippines</li>
              <li>NCDA</li>
              <li>Passport</li>
              <li>Postal ID</li>
              <li>PRC ID</li>
              <li>School ID</li>
              <li>Senior Citizen ID</li>
              <li>SSS Card</li>
              <li>UMID ID</li>
              <li>Voter’s ID</li>
              <li>HMO ID</li>
            </ul>
          </div>
        </IonLabel>
      </div>
    </div>
  );
};

export default ListOfValidIdsDialog;
