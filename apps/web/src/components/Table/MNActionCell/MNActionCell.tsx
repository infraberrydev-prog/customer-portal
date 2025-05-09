import "./MNActionCell.scss";
import { IonButton, IonIcon } from "@ionic/react";
import { Row } from "@tanstack/react-table";
import { ellipsisVertical } from "ionicons/icons";
import { FC, MouseEvent, useEffect, useRef, useState } from "react";
import { usePageStore } from "stores/global/page";

export interface iActionCellItem {
  label: string;
  onClickFn: (data?: Row<object>) => void;
  disabled?: boolean;
  className?: string;
}

interface iMNActionCell {
  btnActionItems: iActionCellItem[];
  disabled?: boolean;
  className?: string;
}

const MNActionCell: FC<iMNActionCell> = ({
  btnActionItems,
  disabled,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { contentRef } = usePageStore();
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent<Document>) => {
    if (
      dropdownRef.current &&
      !(dropdownRef.current as HTMLDivElement).contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  const handleScroll = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (contentRef && contentRef.current) {
      contentRef.current.addEventListener(
        "mousedown",
        handleClickOutside as unknown as EventListener
      );
      contentRef.current.addEventListener(
        "touchstart",
        handleClickOutside as unknown as EventListener
      );
      contentRef.current.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (contentRef && contentRef.current) {
        contentRef.current.removeEventListener(
          "mousedown",
          handleClickOutside as unknown as EventListener
        );
        contentRef.current.removeEventListener(
          "touchstart",
          handleClickOutside as unknown as EventListener
        );
        contentRef.current.removeEventListener("scroll", handleScroll);
      }
    };
  }, [contentRef]);

  return (
    <div className={`mn-action-cell-dropdown ${className}`} ref={dropdownRef}>
      <IonButton
        fill="clear"
        color="medium"
        onClick={toggleDropdown}
        disabled={disabled}
      >
        <IonIcon src={ellipsisVertical} />
      </IonButton>
      {isOpen && (
        <div className={`mn-action-cell-dropdown-menu`}>
          {btnActionItems.map((dropdownItem, index) => {
            return (
              <button
                className={`mn-action-cell-dropdown-item ${
                  dropdownItem.className
                } ${dropdownItem.disabled && "disabled"}`}
                disabled={dropdownItem.disabled}
                key={index}
                onClick={() => {
                  dropdownItem.onClickFn();
                  setIsOpen(false);
                }}
              >
                {dropdownItem.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MNActionCell;
