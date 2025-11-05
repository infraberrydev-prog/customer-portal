import { FC, useEffect, useState, useRef, useMemo, Fragment } from "react";
import pickBy from "lodash/pickBy";
import identity from "lodash/identity";
import isEmpty from "lodash/isEmpty";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "components/MNButton/MNButton";
import {
  IonSelect,
  IonSelectOption,
  IonLabel,
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonIcon,
} from "@ionic/react";
import { SortUpDownArrowIcon, FillterIcon } from "assets/index";
import "./MNDataTableFilterV2.scss";
import { useBreakpoint } from "utils/global";

import {
  MNFormCheckbox,
  MNFormCheckboxProps,
} from "components/forms/MNFormCheckbox/MNFormCheckbox";
import { iFormSearchDropdownProps } from "../../../types/Global/global";
import {
  MNFormDateInputV2,
  MNFormDateInputV2Props,
} from "../../forms/MNFormDateInputV2/MNFormDateInputV2";
import { closeOutline } from "ionicons/icons";
import { useSubdomainStore } from "pages/Landing/LogIn/useSubdomainStore";

export interface iFilterForm {
  dateFrom: string;
  dateTo: string;
  [key: string]: string;
}

export interface iCategoryType {
  categoryFilterLabel: string;
  categoriesCheck: MNFormCheckboxProps[];
  /** Optional explicit role for this category group. If provided, classification
   * of checkbox names will use the role instead of legacy position-based logic.
   * - 'claim' treats the group's checkbox names as claimTypes
   * - 'status' treats the group's checkbox names as statusTypes
   */
  role?: "claim" | "status";
}
interface iMNDataTableFilterV2 {
  onFilterSubmitted: (data: iFilterForm | null) => void;
  handleSelectedSort: (value: string) => void;
  onResetFilter?: () => void;
  topChkBoxList?: iCategoryType[];
  bottomChkBoxList?: iCategoryType[];
  sortOptions?: iFormSearchDropdownProps[];
  className?: string | "";
  hideClearSelectOption?: boolean;
  hideDateRange?: boolean;
  isFormatted?: boolean;
}

const MNDataTableFilterV2: FC<iMNDataTableFilterV2> = ({
  onFilterSubmitted,
  handleSelectedSort,
  onResetFilter,
  sortOptions = [],
  topChkBoxList,
  bottomChkBoxList,
  className,
  hideClearSelectOption,
  hideDateRange,
  isFormatted,
}) => {
  const useFormMethods = useForm<iFilterForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, resetField, getValues, watch } = useFormMethods;
  const [sort, setSort] = useState<string | null>(null);
  const [openSortModal, setOpenSortModal] = useState(false);
  const [openFilter, setOpenFilter] = useState(false);
  const [elemId, setElemId] = useState(""); // note: this to force hydrate the element
  const filterRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  const dateFromField: MNFormDateInputV2Props = {
    label: "Date From",
    name: "dateFrom",
  };
  const dateToField: MNFormDateInputV2Props = {
    label: "Date To",
    name: "dateTo",
  };

  const checkedValues = Object.keys(watch()).filter(
    (key) => watch()[key] && key !== "dateTo" && key !== "dateFrom"
  );
  const datefrom = watch("dateFrom");
  const dateto = watch("dateTo");
  const breakpoint = useBreakpoint();
  const { isOona } = useSubdomainStore();

  const DEFAULT_SORT_OPTIONS = useMemo(() => {
    const options: iFormSearchDropdownProps[] = [
      { label: "Newest to oldest", value: "desc" },
      { label: "Oldest to newest", value: "asc" },
    ];

    if (!isOona) {
      options.push(
        { label: "Highest amount to lowest amount", value: "high-low" },
        { label: "Lowest amount to highest amount", value: "low-high" }
      );
    }

    return options;
  }, [isOona]);

  sortOptions = !isEmpty(sortOptions) ? sortOptions : DEFAULT_SORT_OPTIONS;

  const onSubmit: SubmitHandler<iFilterForm> = (data) => {
    const filterData = data && !isEmpty(data) && pickBy(data, identity);

    if (filterData && onFilterSubmitted) {
      const claimTypeList: string[] = [];
      const statusTypeList: string[] = [];

      // Determine classification of checkbox names. New behavior:
      // - if any category group (top or bottom) provides a `role`, use roles
      //   to classify names. This allows placing status groups at the top.
      // - otherwise, preserve legacy behavior where the first group of
      //   `topChkBoxList` represents claim types.

      const allCategoryGroups: iCategoryType[] = [
        ...(topChkBoxList || []),
        ...(bottomChkBoxList || []),
      ];

      const hasRoles = allCategoryGroups.some((g) => !!g.role);

      let claimTypeNames: string[] = [];

      if (hasRoles) {
        claimTypeNames = allCategoryGroups
          .filter((g) => g.role === "claim")
          .flatMap((g) => g.categoriesCheck.map((item) => item.name));
      } else {
        claimTypeNames =
          topChkBoxList?.[0]?.categoriesCheck.map((item) => item.name) || [];
      }

      Object.entries(filterData).forEach(([key, value]) => {
        if (key !== "dateFrom" && key !== "dateTo" && value) {
          if (claimTypeNames.includes(key)) {
            claimTypeList.push(key);
          } else {
            statusTypeList.push(key);
          }
        }
      });

      const payload = {
        dateFrom: filterData.dateFrom || "",
        dateTo: filterData.dateTo || "",
        claimTypes: claimTypeList.join(","),
        statusTypes: statusTypeList.join(","),
      };

      if (onFilterSubmitted) {
        onFilterSubmitted(!isEmpty(filterData) ? payload : null);
      }
    }
    setOpenFilter(false);
  };

  const resetFields = () => {
    resetField("dateTo", {
      defaultValue: "",
    });
    resetField("dateFrom", {
      defaultValue: "",
    });
    topChkBoxList?.map((item) => {
      item.categoriesCheck?.map((chkbox) =>
        resetField(chkbox.name, {
          defaultValue: undefined,
        })
      );
    });
    setElemId(`force_${Math.random()}`);
    bottomChkBoxList?.map((item) => {
      item.categoriesCheck?.map((chkbox) =>
        resetField(chkbox.name, {
          defaultValue: undefined,
        })
      );
    });
    setElemId(`force_${Math.random()}`);
    if (onResetFilter) onResetFilter();
  };

  useEffect(() => {
    if (sort) {
      handleSelectedSort(sort);
    }
  }, [sort]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (filterRef.current && !filterRef.current.contains(target)) {
        setOpenFilter(false);
      }

      if (sortRef.current && !sortRef.current.contains(target)) {
        setOpenSortModal(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filterValues = getValues() && pickBy(getValues(), identity);

  const isApplyButtonDisabled = () => {
    const hasCheckboxes = checkedValues.length > 0;
    const hasDateFrom = !!datefrom;
    const hasDateTo = !!dateto;

    if (hasCheckboxes && !hasDateFrom && !hasDateTo) return false;
    if (
      (hasCheckboxes && !hasDateFrom && hasDateTo) ||
      (hasCheckboxes && hasDateFrom && !hasDateTo) ||
      (!hasCheckboxes && !hasDateFrom && hasDateTo) ||
      (!hasCheckboxes && hasDateFrom && !hasDateTo)
    )
      return true;
    if (
      (hasDateFrom && hasDateTo) ||
      (hasCheckboxes && hasDateFrom && hasDateTo)
    )
      return false;
    return true;
  };
  const isFormattedLayout = isOona || isFormatted;
  const renderSortOptions = !isFormattedLayout ? (
    <div className="mn-sort-options-content">
      {sortOptions.map((option) => (
        <MNButton
          key={option.value}
          fill="clear"
          className="mn-sort-option-btn"
          onClick={() => {
            setSort(option.value as string);
            setOpenSortModal(false);
          }}
        >
          {option.label}
        </MNButton>
      ))}
      {!hideClearSelectOption && !isFormattedLayout && (
        <MNButton
          fill="clear"
          expand="block"
          className="mn-sort-option-btn clear-btn"
          onClick={() => {
            setSort(null);
            setOpenSortModal(false);
          }}
        >
          Clear
        </MNButton>
      )}
    </div>
  ) : (
    <div className="mn-sort-options-radio-list">
      {sortOptions.map((option) => (
        <div className="radio-wrapper" key={option.value}>
          <span className="label-text">{option.label}</span>
          <input
            type="radio"
            id={`mobile-sort-${option.value}`}
            name="sortOption"
            value={option.value}
            checked={sort === option.value}
            onChange={() => {
              setSort(option.value as string);
              setOpenSortModal(false);
            }}
          />
        </div>
      ))}
    </div>
  );

  const renderForm = useMemo(() => {
    return (
      <div className="mn-filter-contents" ref={filterRef}>
        <FormProvider {...useFormMethods}>
          {breakpoint === "laptop" && isFormattedLayout && (
            <div className="filter-by bold">Filter By</div>
          )}

          <div className="mn-flex gap-16 column filter-section">
            {topChkBoxList?.map((catItem, i) => (
              <Fragment key={i}>
                <div
                  className={`filter-content-header bold ${
                    isFormattedLayout && "isOona"
                  } ${breakpoint}`}
                >
                  {catItem.categoryFilterLabel}
                </div>
                <div className="filter-checkbox-list" key={elemId}>
                  {catItem.categoriesCheck?.map((chkbox, x) => (
                    <MNFormCheckbox key={x} {...chkbox} />
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
          <div className="mn-flex gap-16 column filter-section">
            <div
              className={`filter-content-header bold ${
                isFormattedLayout && "isOona"
              } ${breakpoint}`}
            >
              {!hideDateRange &&
                (isFormattedLayout ? "Date of Request" : "Date Range")}
            </div>
            {!hideDateRange && (
              <div className="mn-flex column item-center gap-16 mn-date-ctnr">
                <MNFormDateInputV2
                  className="mn-filter-datev2-input"
                  {...dateFromField}
                />
                <MNFormDateInputV2
                  className="mn-filter-datev2-input"
                  {...dateToField}
                />
              </div>
            )}
          </div>
          <div className="mn-flex gap-16 column">
            {bottomChkBoxList?.map((catItem, i) => (
              <Fragment key={i}>
                <div
                  className={`filter-content-header bold ${
                    isFormattedLayout && "isOona"
                  } ${breakpoint}`}
                >
                  {catItem.categoryFilterLabel}
                </div>
                <div className="filter-checkbox-list" key={elemId}>
                  {catItem.categoriesCheck?.map((chkbox, x) => (
                    <MNFormCheckbox key={x} {...chkbox} />
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        </FormProvider>
        <div className="filter-action-btns">
          <MNButton
            fill="outline"
            {...(isFormattedLayout
              ? { className: "neutral" }
              : { color: "primary" })}
            onClick={resetFields}
          >
            <IonLabel
              className={isFormattedLayout ? "filter-action-btns-text" : ""}
            >
              Reset
            </IonLabel>
          </MNButton>
          <MNButton
            disabled={isApplyButtonDisabled()}
            onClick={handleSubmit(onSubmit)}
          >
            Apply
          </MNButton>
        </div>
      </div>
    );
  }, [filterValues, openFilter, elemId]);

  return (
    <div className={`mn-dt-sort-filter-container ${breakpoint} ${className}`}>
      <div className={`mn-dt-sort-cntr ${breakpoint}`}>
        {breakpoint != "laptop" ? (
          <>
            <MNButton
              fill="clear"
              className="mn-sort-mobile-btn"
              onClick={() => setOpenSortModal(true)}
            >
              <div className="mn-sort-mobile-btn-wrapper">
                <SortUpDownArrowIcon className="mn-dt-sort-arrow" />
                Sort
                {sort && <div className="mn-sort-marker" />}
              </div>
            </MNButton>

            <IonModal
              isOpen={openSortModal}
              onDidDismiss={() => setOpenSortModal(false)}
              className="mn-dt-sort-modal"
              mode="ios"
              backdropDismiss={true}
              breakpoints={[0.25, 0.75, 1]}
              initialBreakpoint={1}
            >
              <IonHeader translucent>
                <IonToolbar>
                  <IonTitle
                    style={{ paddingInlineStart: 16 }}
                    className="ion-text-start"
                  >
                    {isFormattedLayout ? "Sort" : "Sort Options"}
                  </IonTitle>
                  <IonButton
                    slot="end"
                    fill="clear"
                    onClick={() => setOpenSortModal(false)}
                  >
                    <IonIcon icon={closeOutline} color="medium" />
                  </IonButton>
                </IonToolbar>
              </IonHeader>
              <div className="ion-padding">{renderSortOptions}</div>
            </IonModal>
          </>
        ) : !isFormattedLayout ? (
          <IonSelect
            mode="md"
            className="mn-dt-sort-selection"
            fill="outline"
            interface="popover"
            interfaceOptions={{
              cssClass: "sort-select-popover",
            }}
            justify="start"
            value={sort}
            onIonChange={({ detail: { value } }) => setSort(value)}
          >
            <IonLabel
              className="mn-dt-sort-selection-label"
              slot="start"
              color="#60656D"
            >
              <div className="mn-sort-label-marker">
                <SortUpDownArrowIcon className="mn-dt-sort-arrow" />
                Sort
                {sort && <div className="mn-sort-marker" />}
              </div>
            </IonLabel>
            {sortOptions.map((option) => (
              <IonSelectOption key={option.value} value={option.value}>
                {option.label}
              </IonSelectOption>
            ))}
            {!hideClearSelectOption && (
              <IonSelectOption key="clear" value={null}>
                Clear
              </IonSelectOption>
            )}
          </IonSelect>
        ) : (
          <div
            className="mn-dt-sort-selection"
            style={{ position: "relative" }}
            ref={sortRef}
          >
            <MNButton
              fill="clear"
              className="mn-dt-sort-selection-label"
              onClick={() => setOpenSortModal((prev) => !prev)}
            >
              <div className="mn-sort-label-marker">
                <SortUpDownArrowIcon className="mn-dt-sort-arrow" />
                Sort
                {sort && <div className="mn-sort-marker" />}
              </div>
            </MNButton>

            {openSortModal && (
              <div className="mn-dt-sort-radio-group-popup">
                {sortOptions.map((option) => (
                  <div
                    key={option.value}
                    className="radio-wrapper"
                    onClick={() => {
                      setSort(option.value as string);
                      setOpenSortModal(false);
                    }}
                  >
                    <input
                      type="radio"
                      id={`sort-${option.value}`}
                      name="sortOption"
                      value={option.value}
                      checked={sort === option.value}
                      readOnly
                    />
                    <label htmlFor={`sort-${option.value}`}>
                      <span className="custom-radio" />
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className={`mn-dt-filter-cntr ${breakpoint}`}>
        <MNButton
          fill="clear"
          onClick={() => setOpenFilter(!openFilter)}
          className="mn-dt-filter-cta ion-no-margin"
        >
          <FillterIcon />
          <div className="mn-filter-label-marker">
            <div> Filter </div>
            {!isEmpty(filterValues) && <div className="mn-filter-marker" />}
          </div>
        </MNButton>
        {breakpoint != "laptop" ? (
          <IonModal
            isOpen={openFilter}
            onDidDismiss={() => {
              setOpenFilter(false);
            }}
            backdropDismiss={true}
            className="mn-dt-filter-modal"
            mode="ios"
            breakpoints={[0.25, 0.75, 1]}
            initialBreakpoint={0.65}
          >
            <IonHeader translucent>
              <IonToolbar className="mn-dt-filter-modal-header">
                <IonTitle
                  slot="start"
                  className={`mn-dt-filter-modal-title ${
                    isFormattedLayout && "isOona"
                  }`}
                >
                  Filter
                </IonTitle>
                <IonButton
                  fill="clear"
                  slot="end"
                  onClick={() => setOpenFilter(false)}
                >
                  <IonIcon icon={closeOutline} color={"medium"} />
                </IonButton>
              </IonToolbar>
            </IonHeader>
            <div className="ion-padding">{renderForm}</div>
          </IonModal>
        ) : (
          <>
            {openFilter && (
              <div className="ion-padding mn-dt-filter-content-fields">
                {renderForm}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MNDataTableFilterV2;
