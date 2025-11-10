import { IonButton, IonRippleEffect, IonSpinner } from "@ionic/react";
import React, { forwardRef } from "react";

import "./MNButton.scss";
import { useFormsStore } from "../../stores/global/forms";

type IonButtonProps = React.ComponentProps<typeof IonButton>;
type OverriddenIonButtonProps = Omit<
  IonButtonProps,
  "className" | "color" | "size"
>;

interface MNButtonProps extends Partial<OverriddenIonButtonProps> {
  children: React.ReactNode;
  isFormComponent?: boolean;
  className?: string;
  size?: "large" | "small" | "medium"; // default large
  color?: string;
}

export const MNButton = forwardRef<HTMLIonButtonElement, MNButtonProps>(
  (props, ref) => {
    const {
      children,
      isFormComponent,
      className,
      size,
      disabled,
      ...restProps
    } = props;

    const { formLoading } = useFormsStore();
    return (
      <IonButton
        {...restProps}
        ref={ref}
        mode="ios"
        className={`mn-button ${size ? size : ""} ${
          className ? className : ""
        }`}
        // {...(!!color && {
        //   color: DACOLORS[color],
        // })}
        disabled={disabled || (isFormComponent && formLoading)}
      >
        <IonRippleEffect type="unbounded"></IonRippleEffect>
        {isFormComponent && formLoading ? (
          <IonSpinner name="circular" />
        ) : (
          children
        )}
      </IonButton>
    );
  }
);
