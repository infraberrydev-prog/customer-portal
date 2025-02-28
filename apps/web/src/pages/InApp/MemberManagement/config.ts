
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { iSelectOptionsProps } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { S3_BATCH_UPLOAD_BASE_URL, BATCH_UPLOAD_PREFIX_PATH } from "services/memberManagement";

export const MEMBER_FILTER = [
  {
    categoryFilterLabel: "Gender",
    categoriesCheck: [
      {
        label: `Male`,
        name: "male",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Female`,
        name: "female",
        className: "ion-no-padding ion-no-margin",
      },
    ]
  },
  {
    categoryFilterLabel: "Status",
    categoriesCheck: [
      {
        label: `Active`,
        name: "active",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Inactive`,
        name: "inactive",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Enrolled`,
        name: "enrolled",
        className: "ion-no-padding ion-no-margin",
      },
    ]
  },

] as iCategoryType[];

export const MEMBER_SORT_OPTIONS = [
  {
    label: "Sort by A to Z",
    value: "new-old",
  },
  {
    label: "Sort by Z to A",
    value: "old-new",
  },

] as iSelectOptionsProps[];


export const MEMBER_UPLOAD_TEMPLATE = {
  company: `${S3_BATCH_UPLOAD_BASE_URL}/${BATCH_UPLOAD_PREFIX_PATH}/Mediflex_Member_Upload_Company_Template.xlsx`,
  lgu: `${S3_BATCH_UPLOAD_BASE_URL}/${BATCH_UPLOAD_PREFIX_PATH}/Mediflex_Member_Upload_General_Template.xlsx`
}