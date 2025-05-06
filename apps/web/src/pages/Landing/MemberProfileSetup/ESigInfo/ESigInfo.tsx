import { IonIcon, IonImg, IonLabel } from "@ionic/react";
import SignatureCanvas from "react-signature-canvas";
import "./ESigInfo.scss";
import { Suspense, useEffect, useRef, useState } from "react";
import { MNButton } from "components/MNButton/MNButton";
import { refresh } from "ionicons/icons";
import { RENDER_PAGE } from "../config";
import { useMNStepperStore } from "components/MNStepper/useMNStepperStore";
import { useMemberProfileSetupStore } from "../store";
import { getApiErrorMsg, useBreakpoint } from "utils/global";
import { shallow } from "zustand/shallow";
import isEmpty from "lodash/isEmpty";
import { useFormsStore } from "stores/global/forms";
import { awsUploadPhotoToS3 } from "utils/lib/common";
import {
  KIOSK_S3_PREFIX,
  MEMBER_BIO_TYPE_CONFIG,
} from "../../../../types/Global/constants";
import { saveBio } from "../../../../services/members";
import { AxiosError } from "axios";
import { showToast } from "../../../../components/MNToastMessage/MNToastMessage";
import { queryClient } from "../../../../routes/RouterQuery";

const ESigInfo = () => {
  const { currentSteps, setCurrentSteps } = useMNStepperStore();
  const { setFormLoading } = useFormsStore();
  const { eSigPhoto, setESigPhoto, memberProfileDetails } =
    useMemberProfileSetupStore((store) => {
      return {
        eSigPhoto: store.eSigPhoto,
        setESigPhoto: store.setESigPhoto,
        memberProfileDetails: store.memberProfileDetails,
      };
    }, shallow);
  const breakpoint = useBreakpoint();
  const signatureRef = useRef<SignatureCanvas>(null);
  const [signatureReady, setSignatureReady] = useState(false);

  const handleRetry = () => {
    if (signatureRef.current) {
      signatureRef.current.clear();
    }
    setESigPhoto(null);
    setSignatureReady(false);
  };

  const allowRetry = signatureRef.current && !signatureRef.current.isEmpty();

  useEffect(() => {
    if (
      memberProfileDetails &&
      !isEmpty(memberProfileDetails) &&
      memberProfileDetails?.memberProfile.biometrics.eSignatureUrl
    ) {
      setESigPhoto(
        memberProfileDetails?.memberProfile.biometrics.eSignatureUrl
      );
    }
  }, [memberProfileDetails, memberProfileDetails?.memberProfile]);

  const handleSubmitESignature = async () => {
    console.log("eSigPhoto --- ", eSigPhoto);
    if (
      memberProfileDetails &&
      !isEmpty(memberProfileDetails) &&
      memberProfileDetails?.memberProfile.biometrics.eSignatureUrl
    ) {
      try {
        // todo: edgeCase -- optimize should be steps only
        const saveResp = await saveBio({
          memberExternalID: memberProfileDetails.memberProfile.profile.id,
          currentStepNumber: RENDER_PAGE.stepTwo,
          bioType: MEMBER_BIO_TYPE_CONFIG.eSign,
          photoUrl:
            memberProfileDetails?.memberProfile.biometrics.eSignatureUrl,
        });
        if (saveResp && saveResp.status.success) {
          setCurrentSteps(RENDER_PAGE.stepThree);
        }
      } catch (error) {
        console.log("handleSubmitESignature -- error -- ", error);
        const errorMsg = getApiErrorMsg(error as AxiosError);
        showToast("error", {
          message: errorMsg,
        });
      }
    } else {
      setFormLoading(true);
      try {
        if (signatureRef.current && memberProfileDetails) {
          const signature = signatureRef.current.getTrimmedCanvas().toDataURL();
          const response = await awsUploadPhotoToS3({
            base64Image: signature,
            fileName: `${
              memberProfileDetails.memberProfile.profile.id
            }_${new Date().toISOString()}`,
            prefix: `${KIOSK_S3_PREFIX.eSigPhoto}/${memberProfileDetails?.memberProfile.profile.id}`,
          });

          console.log("awsUploadPhotoToS3 - API - response ----- ", response);
          if (response && response.fileUrl) {
            const saveResp = await saveBio({
              memberExternalID: memberProfileDetails.memberProfile.profile.id,
              currentStepNumber: RENDER_PAGE.stepTwo,
              bioType: MEMBER_BIO_TYPE_CONFIG.eSign,
              photoUrl: response.fileUrl,
            });
            console.log("saveBio - API - saveResp --- ", saveResp);
            if (saveResp && saveResp.status.success && saveResp.data) {
              queryClient.invalidateQueries({
                queryKey: ["GET_MEMBER_PROFILE_DETAILS"],
              });
              setCurrentSteps(RENDER_PAGE.stepThree);
            }
          }
          setFormLoading(false);
        }
      } catch (error) {
        console.log("handleSubmitESignature -- error -- ", error);
        const errorMsg = getApiErrorMsg(error as AxiosError);
        showToast("error", {
          message: errorMsg,
        });
        setFormLoading(false);
      }
    }
  };

  if (currentSteps !== RENDER_PAGE.stepTwo) return;
  return (
    <div className={`step-4-card ${breakpoint}`}>
      <div className="form-title-desc dark">
        <IonLabel className="form-title">Member Profile Setup</IonLabel>
        {isEmpty(eSigPhoto) ? (
          <IonLabel className="form-desc">
            Add your e-signature in the box below.
          </IonLabel>
        ) : (
          <></>
        )}
      </div>
      <div className="canvas-container">
        {eSigPhoto ? (
          <Suspense fallback={<></>}>
            <IonImg key={"signature-canvas"} src={eSigPhoto} />
          </Suspense>
        ) : (
          <Suspense fallback={<></>}>
            <SignatureCanvas
              key={"signature-canvas"}
              ref={signatureRef}
              clearOnResize
              onEnd={() => setSignatureReady(true)}
              canvasProps={{
                className: "signature-canvas",
              }}
            />
          </Suspense>
        )}
      </div>
      {!isEmpty(eSigPhoto) && (
        <IonLabel className="form-desc">
          You have already added your e-signature.
        </IonLabel>
      )}
      <div className="mn-flex column gap-8">
        {!eSigPhoto ? (
          <MNButton onClick={handleSubmitESignature} disabled={!signatureReady}>
            Confirm
          </MNButton>
        ) : (
          <MNButton onClick={handleSubmitESignature}>Next</MNButton>
        )}
        {isEmpty(eSigPhoto) ? (
          <MNButton
            fill="outline"
            onClick={handleRetry}
            disabled={!allowRetry}
            color="primary"
          >
            Retry <IonIcon className="retry-icon" src={refresh} />
          </MNButton>
        ) : (
          <></>
        )}

        {!isEmpty(eSigPhoto) && (
          <MNButton
            fill="outline"
            color="primary"
            onClick={() => {
              setCurrentSteps(RENDER_PAGE.stepTwo);
            }}
          >
            Previous
          </MNButton>
        )}
      </div>
    </div>
  );
};

export default ESigInfo;
