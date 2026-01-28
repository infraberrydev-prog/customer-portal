import "./TrainingCard.scss";
import { IonIcon, IonImg } from "@ionic/react";
import { arrowForward } from "ionicons/icons";
import { MNButton } from "components/MNButton/MNButton";
import { useBreakpoint } from "utils/global";
import { useMNDialogStore } from "components/MNDialog/store";
import { useSelectedBrandStore } from "../../Brands/store";
import genericTrainingImgDesktop from "assets/genericPNG/generic-training-img-desktop-1.png";
import genericTrainingImgMobile from "assets/genericPNG/generic-training-img-mobile-1.png";
import ShopCodeDialog from "./ShopCodeDialog/ShopCodeDialog";
import { useMutation } from "@tanstack/react-query";
import { requestTraining } from "services/shop/catalog";
import { useFormsStore } from "stores/global/forms";
import { useMNDisplayError } from "utils/hooks/useMNDisplayError";
import { useAuthStore } from "stores/global/auth";
import { useWindowSize } from "react-use";

const TrainingCard = ({ logo }: { logo: string }) => {
  const { authUser } = useAuthStore();
  const breakpoint = useBreakpoint();
  const { width } = useWindowSize();
  const isLaptopLarge = width > 1096;
  const isMobileLarge = width > 390 && width < 460;
  const { setFormLoading } = useFormsStore();
  const { selectedBrand } = useSelectedBrandStore();
  const { showDialog } = useMNDialogStore();
  const trainingImg =
    breakpoint === "laptop"
      ? genericTrainingImgDesktop
      : genericTrainingImgMobile;
  const supportEmail = selectedBrand?.supportEmail
    ? selectedBrand?.supportEmail 
    : "mediflex_contactus@medilink.com";

  const requestTrainingForBrand = useMutation({
    mutationFn: requestTraining,
    onSuccess: (data) => {
      if (data?.status?.success) {
        showDialog({
          dialogComponent: <ShopCodeDialog />,
          hideCloseBtn: false,
        });
      } else {
        throw new Error();
      }
    },
    onSettled: () => {
      setFormLoading(false);
    },
  });

  useMNDisplayError({
    error: requestTrainingForBrand.error,
    isError: requestTrainingForBrand.error ? true : false,
    showUnexpectedErrorMessage: true,
  });

  const handleRequest = async (trainingRequested: boolean) => {
    if (trainingRequested) {
      showDialog({
        dialogComponent: <ShopCodeDialog />,
        hideCloseBtn: false,
      });
      return;
    }
    setFormLoading(true);
    await requestTrainingForBrand.mutateAsync({
      params: {
        memberExternalId: authUser?.profile.id || "",
        catalogId: selectedBrand?.id || 0,
      },
    });
  };

  return (
    <div className={`training-card ${breakpoint}`}>
      <div className={`contents mn-card`}>
        <div className={`mn-flex column contents-details ${breakpoint}`}>
          <div className="logo-wrapper">
            <IonImg className="logo" src={logo} />
          </div>
          <div className={`mn-text desc text ${breakpoint}`}>
            Become an advocate of accessible health. Sign up now!
          </div>
          <MNButton
            className={`training-btn ${breakpoint}`}
            fill="solid"
            color="primary"
            isFormComponent
            onClick={() => handleRequest(selectedBrand?.trainingRequested)}
          >
            <div className="training-btn-content">
              {selectedBrand?.trainingRequested
                ? "Enter Shop Code"
                : "Request Training"}
              <IonIcon src={arrowForward} />
            </div>
          </MNButton>
          <div className={`mn-text desc email ${breakpoint}`}>
            For more info contact <b>{supportEmail}</b>
          </div>
        </div>
        <IonImg
          key={trainingImg}
          src={trainingImg}
          alt="training-banner"
          className={`img-wrapper ${isLaptopLarge && "laptop-large"} ${
            isMobileLarge && "mobile-large"
          } ${!isLaptopLarge && !isMobileLarge && breakpoint}`}
        />
      </div>
    </div>
  );
};
export default TrainingCard;
