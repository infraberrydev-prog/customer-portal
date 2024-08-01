import {
  useEffect,
  useRef,
  useState,
  MouseEvent,
  MutableRefObject,
} from "react";
import "./DropdownButton.scss";
import { IonIcon } from "@ionic/react";
import { chevronDown } from "ionicons/icons";
import { usePageStore } from "stores/global/page";
import { useLocation } from "react-use";

interface iDropdownButton {
  items: { text: string; handleOnClick: () => void }[];
  btnLabel: string;
  btnStyles?: string;
  pageRef?: MutableRefObject<HTMLIonContentElement>;
}

const DropdownButton = ({
  items,
  btnLabel,
  btnStyles,
  pageRef,
}: iDropdownButton) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { setDropdownClose } = usePageStore();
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
    setDropdownClose(() => {
      // work around - swiper js, cancel the html events
      setIsOpen(false);
    });
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (pageRef && pageRef.current) {
      pageRef.current.addEventListener(
        "mousedown",
        handleClickOutside as unknown as EventListener
      );
      pageRef.current.addEventListener(
        "touchstart",
        handleClickOutside as unknown as EventListener
      );
      pageRef.current.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (pageRef && pageRef.current) {
        pageRef.current.removeEventListener(
          "mousedown",
          handleClickOutside as unknown as EventListener
        );
        pageRef.current.removeEventListener(
          "touchstart",
          handleClickOutside as unknown as EventListener
        );
        pageRef.current.removeEventListener("scroll", handleScroll);
      }
    };
  }, [pageRef]);

  return (
    <div className="dropdown" ref={dropdownRef}>
      <button className={`btn-dropdown ${btnStyles}`} onClick={toggleDropdown}>
        {btnLabel} <IonIcon src={chevronDown} />
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          {items.map((dropdownItem, index) => {
            return (
              <div
                className="dropdown-item dark"
                key={index}
                onClick={dropdownItem.handleOnClick}
              >
                {dropdownItem.text}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DropdownButton;
