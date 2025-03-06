import "./IdWidget.scss";
import { IonImg } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import { useBreakpoint } from "../../../../../utils/global";
import { MNKeyValuePair } from "../../../../../components/MNKeyValuePair/MNKeyValuePair";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";
import { getIdUrlByType } from "../../config";
import { useAuthStore } from "stores/global/auth";

const IdWidget = () => {
  const breakpoint = useBreakpoint();
  const { authUser } = useAuthStore();

  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Linked IDs</div>

        {authUser?.linkedIds.map((linkedId) => (
          <div
            className="mn-card card-padding-16 mn-flex column gap-16"
            key={linkedId.idNo}
          >
            <div className={`id-logo-verified-container ${breakpoint}`}>
              <div className="id-type-label">{linkedId.description}</div>
              <div className="mn-flex gap-8">
                <IonImg
                  className="mm-view-img"
                  src={String(getIdUrlByType(linkedId.type))}
                />
                {linkedId.isVerified && (
                  <div className="id-verified-cntnr">
                    Verified
                    <VerifiedIcon className="verified-icon" />
                  </div>
                )}
              </div>
            </div>
            <div className="mn-flex wrap gap-8">
              <MNKeyValuePair keyText="ID Number" value={linkedId.idNo} />
              {linkedId.isVerified && (
                <MNKeyValuePair
                  keyText="Date Verified"
                  value={linkedId?.dateVerified || ""}
                />
              )}
            </div>
            {(linkedId?.frontIdUrl || linkedId?.backIdUrl) && (
              <div className="mn-flex wrap gap-8">
                <div className="mn-flex column gap-8">
                  <div className="profile-details-subtitle">ID Photos</div>
                  <div className="mn-flex gap-8">
                    {linkedId.frontIdUrl && (
                      <MNThumbnailPhotoPreview
                        image={linkedId.frontIdUrl || ""}
                        title={linkedId.description}
                        className="profile-image-thumbnails"
                      />
                    )}
                    {linkedId.backIdUrl && (
                      <MNThumbnailPhotoPreview
                        image={linkedId.backIdUrl || ""}
                        title={linkedId.description}
                        className="profile-image-thumbnails"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default IdWidget;
