import { FC, useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "components/MNButton/MNButton";
import { IonSelect, IonSelectOption, IonLabel } from "@ionic/react";
import { SortUpDownArrowIcon, FillterIcon } from "assets/index";
import "./MNDataTableFilter.scss";
import {
  MNFormDateInput,
  MNFormDateInputProps,
} from "components/forms/MNFormDateInput/MNFormDateInput";
import {
  MNFormCheckbox,
  MNFormCheckboxProps,
} from "components/forms/MNFormCheckbox/MNFormCheckbox";
import dayjs from "dayjs";

export interface iSelectOptionsProps {
  label: string;
  value: string;
}

export interface iFilterForm {
  dateFrom: string;
  dateTo: string;
}

interface iMNDataTableFilter {
  onFilterSubmitted: (data: iFilterForm) => void;
  sortOptions: iSelectOptionsProps[];
  availmentTypes: MNFormCheckboxProps[];
  className?: string | "";
}

const MNDataTableFilter: FC<iMNDataTableFilter> = ({
  onFilterSubmitted,
  sortOptions,
  availmentTypes,
  className,
}) => {
  const useFormMethods = useForm<iFilterForm>({
    mode: "onChange",
    reValidateMode: "onChange",
  });
  const { handleSubmit, resetField } = useFormMethods;
  const [sort, setSort] = useState("");
  const [openFilter, setOpenFilter] = useState(false);

  const dateFromField: MNFormDateInputProps = {
    label: "Date From",
    name: "dateFrom",
    title: "Date From",
    presentation: "date",
  };
  const dateToField: MNFormDateInputProps = {
    label: "Date To",
    name: "dateTo",
    title: "Date To",
    presentation: "date",
  };

  const onSubmit: SubmitHandler<iFilterForm> = (data) => {
    console.log("data -- ", data);
    const dateFrom = dayjs(data.dateFrom).toString();
    console.log("dateFrom ---- ", dateFrom);
    if (onFilterSubmitted) {
      onFilterSubmitted(data);
    }

    setOpenFilter(false);
  };

  const resetFields = () => {
    console.info("reset");
    resetField("dateTo", {
      defaultValue: "",
    });
    resetField("dateFrom", {
      defaultValue: "",
    });
  };

  return (
    <div className={`kpp-sort-filter-container ${className}`}>
      <div className="kpp-sort-cntr">
        <IonSelect
          className="kpp-sort-selection"
          fill="outline"
          interface="popover"
          interfaceOptions={{
            cssClass: "sort-select-popover",
          }}
          justify="start"
          value={sort}
          onIonChange={({ detail: { value } }) => {
            console.log("calling internal change --", value);
            setSort(value);
          }}
        >
          <IonLabel className="kpp-sort-selection-label" slot="start">
            <SortUpDownArrowIcon className="kpp-sort-arrow" />
            Sort
          </IonLabel>
          {sortOptions.map((option) => (
            <IonSelectOption
              key={option.label}
              className="kpp-sort-select-option"
              value={option.value}
            >
              {option.label}
            </IonSelectOption>
          ))}
        </IonSelect>
      </div>
      <div className="kpp-filter-cntr">
        <div
          onClick={() => setOpenFilter(!openFilter)}
          className="kpp-filter-cta"
        >
          <FillterIcon /> Filter
        </div>
      </div>
      {openFilter && (
        <div className="ion-padding kpp-filter-content-fields">
          <FormProvider {...useFormMethods}>
            <div className="filter-content-header">Filter by</div>
            <div className="kpp-list-ctn">
              <div className="mn-flex item-center gap-16 user-inputs-ctnr">
                <MNFormDateInput
                  className="user-info-inputs"
                  {...dateFromField}
                />
              </div>
              <div className="mn-flex item-center gap-16 user-inputs-ctnr">
                <MNFormDateInput
                  className="user-info-inputs"
                  {...dateToField}
                />
              </div>
              <div className="mn-flex gap-16 column">
                <div className="filter-content-header">Availment Type</div>
                <div className="filter-checkbox-list">
                  {availmentTypes.map((chkbox, i) => (
                    <MNFormCheckbox key={i} {...chkbox} />
                  ))}
                </div>
              </div>
            </div>
          </FormProvider>
          <div className="consent-action-btns">
            <MNButton fill="outline" color="primary" onClick={resetFields}>
              Reset
            </MNButton>
            <MNButton onClick={handleSubmit(onSubmit)}>Apply</MNButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default MNDataTableFilter;
