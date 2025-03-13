
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iSelectOptionsProps } from "components/Table/MNDataTableFilter/MNDataTableFilter";

export const MEMBER_FILTER = [
  {
    categoryFilterLabel: "Gender",
    categoriesCheck: [
      {
        label: `Male`,
        name: "Male",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Female`,
        name: "Female",
        className: "ion-no-padding ion-no-margin",
      },
    ]
  },
  {
    categoryFilterLabel: "Status",
    categoriesCheck: [
      {
        label: `Active`,
        name: "Active",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Inactive`,
        name: "Inactive",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Enrolled`,
        name: "Enrolled",
        className: "ion-no-padding ion-no-margin",
      },
    ]
  },

] as iCategoryType[];

export const MEMBER_SORT_OPTIONS = [
  {
    label: "Sort by A to Z",
    value: "asc",
  },
  {
    label: "Sort by Z to A",
    value: "desc",
  },

] as iSelectOptionsProps[];

const S3_BATCH_UPLOAD_BASE_URL = import.meta.env.VITE_APP_AWS_S3_BASE_URL;
export const MEMBER_UPLOAD_TEMPLATE = {
  company: `${S3_BATCH_UPLOAD_BASE_URL}/batch_upload_template/Mediflex_Member_Upload_Company_Template.xlsx`,
  lgu: `${S3_BATCH_UPLOAD_BASE_URL}/batch_upload_template/Mediflex_Member_Upload_General_Template.xlsx`
}