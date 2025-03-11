import "./LinkedIdCard.scss";
import { IonImg } from "@ionic/react";
import { VerifiedIcon } from "assets/index";
import philSysPng from "assets/genericPNG/philSys.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
import { MNKeyValuePair } from "components/MNKeyValuePair/MNKeyValuePair";
import { useBreakpoint } from "../../../../../../utils/global";
import { PROFILE_VERIFIED_ID } from "pages/InApp/Profile/config";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";

const LinkedIdCard = () => {
  const breakpoint = useBreakpoint();
  return (
    <div className={`mn-flex column gap-8 mn-card card-padding-24`}>
      <div className="mn-flex column gap-16">
        <div className="profile-details-subtitle">Linked IDs</div>

        {/* National ID Section */}
        <div className="mn-card card-padding-16 mn-flex column gap-16">
          <div className={`id-logo-verified-container ${breakpoint}`}>
            <div className="id-type-label">Philippine Statistics Authority</div>
            <div className="mn-flex gap-8">
              <IonImg className="mm-view-img" src={philSysPng} />
              <div className="id-verified-cntnr">
                Verified
                <VerifiedIcon className="verified-icon" />
              </div>
            </div>
          </div>
          <div className="mn-flex wrap gap-8">
            <MNKeyValuePair keyText="ID Number" value="2024-00847833" />
            <MNKeyValuePair keyText="Date Verified" value="12-NOV-2024" />
          </div>
        </div>

        {/* PhilHealth ID Section */}
        <div className="mn-card card-padding-16 mn-flex column gap-16">
          <div className={`id-logo-verified-container ${breakpoint}`}>
            <div className="id-type-label">PhilHealth ID</div>
            <div className="mn-flex gap-8">
              <IonImg className="mm-view-img" src={philHealthLogo} />
              <div className="id-verified-cntnr">
                Verified
                <VerifiedIcon className="verified-icon" />
              </div>
            </div>
          </div>
          <div className="mn-flex wrap gap-8">
            <MNKeyValuePair keyText="ID Number" value="03-025527945-5" />
            <MNKeyValuePair keyText="Date Verified" value="12-NOV-2024" />
          </div>

          {/* PhilHealth ID Photos */}
          <div className="mn-flex wrap gap-8">
            <div className="mn-flex column gap-8">
              <div className="id-type-label">ID Photos</div>
              <div className="mn-flex gap-8">
              {PROFILE_VERIFIED_ID.map((item, i) => (
                  <MNThumbnailPhotoPreview
                    key={i}
                    image={item.image}
                    title={item.title}
                    className="profile-image-thumbnails"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkedIdCard;
