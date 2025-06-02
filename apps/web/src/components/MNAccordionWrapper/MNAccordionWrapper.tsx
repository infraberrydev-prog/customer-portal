import React, { FC, useRef, useState } from "react";
import "./MNAccordionWrapper.scss";
import {
  IonAccordion,
  IonAccordionGroup,
  IonIcon,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { chevronDown, chevronUp } from "ionicons/icons";

interface iMNAccordionWrapper {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  updateSwiperHeight?: () => void;
  classStyles?: string;
}

const MNAccordionWrapper: FC<iMNAccordionWrapper> = ({
  title,
  children,
  defaultOpen = false,
  updateSwiperHeight,
  classStyles,
}) => {
  const accordionGroup = useRef<null | HTMLIonAccordionGroupElement>(null);
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <IonAccordionGroup
      className={`mn-accordion-wrapper-group ${classStyles}`}
      mode="ios"
      animated={true}
      ref={accordionGroup}
      value={isOpen ? "open" : undefined}
    >
      <IonAccordion
        className="mn-accordion-wrapper secondary mn-border-color"
        toggleIcon=""
        value="open"
      >
        <IonItem
          className={`mn-accordion-wrapper-item ${isOpen ? "active" : ""}`}
          lines="none"
          slot="header"
          detail={false}
          onClick={() => {
            setIsOpen(!isOpen);
            // Update swiper height
            setTimeout(() => {
              updateSwiperHeight?.();
            }, 100);
          }}
        >
          <IonLabel className="mn-accordion-title secondary">{title}</IonLabel>
          <IonIcon src={isOpen ? chevronUp : chevronDown} slot="end" />
        </IonItem>
        <div className="mn-accordion-children dark" slot="content">
          {children}
        </div>
      </IonAccordion>
    </IonAccordionGroup>
  );
};

export default MNAccordionWrapper;
