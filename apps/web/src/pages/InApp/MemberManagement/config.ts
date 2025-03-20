import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iFormSearchDropdownProps } from "../../../types/Global/global";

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
    ],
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
    ],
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
] as iFormSearchDropdownProps[];

export const MEMBER_UPLOAD_TEMPLATE = {
  company: `https://mediflex-upload.s3.ap-southeast-1.amazonaws.com/batch_upload_template/Mediflex_Member_Upload_Company_Template.xlsx`,
  lgu: ` https://mediflex-upload.s3.ap-southeast-1.amazonaws.com/batch_upload_template/Mediflex_Member_Upload_General_Template.xlsx`,
};
