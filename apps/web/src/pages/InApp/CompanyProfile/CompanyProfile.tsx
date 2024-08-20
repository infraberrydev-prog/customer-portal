import { useEffect } from "react";
import "./CompanyProfile.scss";
import { useHeaderStore } from "../../../stores/global/header";
import ROUTES_URL from "../../../routes/constants/routes";
import MNPageNavAnimation from "../../../components/MNPageNavAnimation/MNPageNavAnimation";
import MNBreadcrumbs from "components/forms/MNBreadcrumbs/MNBreadcrumbs";
import { useBreakpoint } from "utils/global";

const BREADCRUMBS_ITEMS = [
  { url: ROUTES_URL.profile.index, text: "Company Profile" },
];
const CompanyProfile = () => {
  const { setBreadcrumbsItems } = useHeaderStore();
  const breakpoint = useBreakpoint();

  useEffect(() => {
    setBreadcrumbsItems(BREADCRUMBS_ITEMS);
  }, []);
  return (
    <MNPageNavAnimation>
      <div className={`company-profile-page ${breakpoint}`}>
        <MNBreadcrumbs />
        <div className="company-profile-container">
          <div className="company-profile-title">Company Details</div>
          <div className="company-profile-subtitle">
            View your company details below.
          </div>
          <div className="company-details">
            <div className="company-details-content">
              <p className="company-label">Company Name</p>
              <p className="company-text">The Gastronomic Joint</p>
            </div>
            <div className="company-details-content">
              <p className="company-label">Overview</p>
              <p className="company-text">
                The Gastronomic Joint is a premier dining destination that
                seamlessly blends the art of fine dining with the warmth of
                casual comfort. Located in the heart of downtown, our restaurant
                is a haven for food enthusiasts and culinary adventurers alike.
                At The Gastronomic Joint, we believe that every meal should be
                an unforgettable experience, which is why we are dedicated to
                serving dishes that delight both the palate and the senses.
              </p>
              <p className="company-text">
                At The Gastronomic Joint, we are more than just a restaurant; we
                are a community of food lovers. Join us and embark on a culinary
                journey that transcends the ordinary, where every bite tells a
                story and every meal is a celebration of flavor.
              </p>
            </div>
            <div className="company-details-content">
              <p className="company-label">Address</p>
              <p className="company-text">
                3308 Zapote, Makati, 1205 Metro Manila
              </p>
            </div>
            <div className="company-details-content">
              <p className="company-label">Website</p>
              <p className="company-text">
                <a
                  href="https://www.thegastronomicjoint.com.ph"
                  target="_blank"
                >
                  https://www.thegastronomicjoint.com.ph
                </a>
              </p>
            </div>
            <div className="company-details-content">
              <p className="company-label">Industry</p>
              <p className="company-text">Food & Beverage, Restaurant</p>
            </div>
            <div className="company-details-content">
              <p className="company-label">Total number of Employees</p>
              <p className="company-text">50-100</p>
            </div>
          </div>
        </div>
      </div>
    </MNPageNavAnimation>
  );
};

export default CompanyProfile;
