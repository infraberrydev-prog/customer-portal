import { FC, useState, useMemo } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { MNButton } from "components/MNButton/MNButton";
import {
  IonSelect,
  IonSelectOption,
  IonLabel,
  IonPopover,
  // IonContent,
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
import { isEmpty } from "lodash";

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
  const { handleSubmit, watch, resetField } = useFormMethods;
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

  const dateTo = watch("dateTo");
  const dateFrom = watch("dateFrom");

  const onSubmit: SubmitHandler<iFilterForm> = (data) => {
    console.log("data -- ", data);
    const dateFrom = dayjs(data.dateFrom).toString();
    console.log("dateFrom ---- ", dateFrom);
    if (onFilterSubmitted) {
      onFilterSubmitted(data);
    }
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

  const hasEmptyFields = useMemo(() => {
    const fieldsEmpty = isEmpty(dateTo) || isEmpty(dateFrom);
    return fieldsEmpty;
  }, [dateToField, dateFromField]);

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
        <div id="filter-trigger">
          <FillterIcon /> Filter
        </div>
        <IonPopover
          trigger="filter-trigger"
          size="auto"
          showBackdrop={false}
          className="table-filter-container"
        >
          <div className="ion-padding kpp-filter-content-fields">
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
                disabled={hasEmptyFields}
                onClick={resetFields}
              >
                Reset
              </MNButton>
              <MNButton onClick={handleSubmit(onSubmit)}>Apply</MNButton>
            </div>
          </div>
        </IonPopover>
      </div>
    </div>
  );
};

export default MNDataTableFilter;
