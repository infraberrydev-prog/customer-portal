import { FC, useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "components/MNButton/MNButton";
import {
  IonSelect,
  IonSelectOption,
  IonLabel,
  IonPopover,
  IonContent,
} from "@ionic/react";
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
  const { handleSubmit } = useFormMethods;
  const [sort, setSort] = useState("");

  const dateFromField: MNFormDateInputProps = {
    label: "Date From",
    name: "dateFrom",
    title: "Date From",
    presentation: "date",
    rules: {
      required: "This is required.",
    },
  };
  const dateToField: MNFormDateInputProps = {
    label: "Date To",
    name: "dateTo",
    title: "Date To",
    presentation: "date",
    rules: {
      required: "This is required.",
    },
  };

  const onSubmit: SubmitHandler<iFilterForm> = (data) => {
    console.log("data -- ", data);
    const dateFrom = dayjs(data.dateFrom).toString();
    console.log("dateFrom ---- ", dateFrom);
    if (onFilterSubmitted) {
      onFilterSubmitted(data);
    }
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
      <div className="kpp-filter-cntr" id="filter-trigger">
        <div>
          <FillterIcon /> Filter
        </div>
        <IonPopover
          trigger="filter-trigger"
          size="auto"
          showBackdrop={false}
          className="table-filter-container"
        >
          <IonContent class="ion-padding kpp-filter-content-fields">
            <div className="filter-content-header">Filter by</div>
            <FormProvider {...useFormMethods}>
              <div className="user-form-ctnr">
                <div className="mn-flex item-center gap-16 user-inputs-ctnr">
                  <MNFormDateInput
                    className="user-info-inputs"
                    {...dateFromField}
                    isFormComponent
                  />
                </div>
                <div className="mn-flex item-center gap-16 user-inputs-ctnr">
                  <MNFormDateInput
                    className="user-info-inputs"
                    {...dateToField}
                    isFormComponent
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
              <MNButton
                fill="outline"
                color="primary"
                disabled
                onClick={handleSubmit(onSubmit)}
              >
                Reset
              </MNButton>
              <MNButton onClick={handleSubmit(onSubmit)}>Apply</MNButton>
            </div>
          </IonContent>
        </IonPopover>
      </div>
    </div>
  );
};

export default MNDataTableFilter;
