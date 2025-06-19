import { IonLabel, IonSearchbar } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
// import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useBreakpoint } from "utils/global";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { DEFAULT_MAX } from "utils/lib/validations";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import { ReimbursementViewColumns } from "./Columns";
// import { useEffect } from "react";
import MNPagination from "components/MNPagination/MNPagination";
import { iReimbursementDetails } from "types/Reimbursement/Reimbursement";
import "./ReimbursementTable.scss";
import { useNavigate } from "react-router-dom";
import ROUTES_URL from "routes/constants/routes";
import { RequestReimbursementIcon, NoLoaFound } from "assets/index";
import MNDataTableFilterV2 from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { iCategoryType } from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import { useMemberAccountDetailsStore } from "pages/InApp/Home/EmployeeView/store";

const sampleReimData: iReimbursementDetails[] = [
  {
    memberName: "Joshua Miguel Abordo",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4001",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "",
    status: "Submitted",
  },
  {
    memberName: "Jane Smith",
    accountType: "Dependent",
    claimType: "Consultation",
    claimNumber: "4002",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Approved",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4003",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Declined",
  },
  {
    memberName: "Jane Smith",
    accountType: "Dependent",
    claimType: "Consultation",
    claimNumber: "4005",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Approved",
  },
  {
    memberName: "Jane Smith",
    accountType: "Dependent",
    claimType: "Consultation",
    claimNumber: "4006",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Approved",
  },
  //
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4007",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4008",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4009",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4010",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4011",
    dateOfRequest: "29-JAN-2025",
    dateOfAvailment: "28-JAN-2025",
    amount: "5000",
    status: "Declined",
  },
];

const claimType = [
  {
    categoryFilterLabel: "Claim Type",
    categoriesCheck: [
      {
        label: `Consultation`,
        name: "consultation",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Inpatient (IP)`,
        name: "inpatient",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Pharmacy / Medicine`,
        name: "pharmacy",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Optical`,
        name: "optical",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Maternity`,
        name: "maternity",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Dental`,
        name: "dental",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
] as iCategoryType[];

const statusType = [
  {
    categoryFilterLabel: "Status",
    categoriesCheck: [
      {
        label: `Submitted`,
        name: "submitted",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Approved`,
        name: "approved",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Declined`,
        name: "declined",
        className: "ion-no-padding ion-no-margin",
      },
    ],
  },
] as iCategoryType[];

const ReimbursementTable = () => {
  const { handleSetSearchValue, searchValue } =
    // const { dataTable, handleSetTableData, handleSetSearchValue, searchValue } =
    useMNTableUtil();
  const {
    page,
    // handleSetTotalPages,
    // totalPages,
    // totalRows,
    handleSetPage,
    // handleSetTotalRows,
    handPageClick,
    handleNextPage,
    handlePrevPage,
  } = useMNPagination();
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint !== "laptop";
  const navigate = useNavigate();
  const { goTo } = useNavigateAnimation();

  const renderNoData = (
    <>
      <div className="mn-flex gap-8 column loa-no-data">
        <MNNoDataAvailable
          icon={<NoLoaFound />}
          text="Reimbursement Not Found"
          description="Would you like to Request Reimbursement?"
        />
        <MNButton className="neutral" fill="outline" size="medium">
          <IonLabel className="previous-text">
            Yes, Request Reimbursement
          </IonLabel>
        </MNButton>
      </div>
    </>
  );

  // useEffect(() => {
  //   console.log(`ismobile: ${isMobile}`);
  //   console.log("breakpoint:", breakpoint);
  // }, [isMobile, breakpoint]);

  const handleButtonClick = (loa: iReimbursementDetails) => {
    navigate(ROUTES_URL.reimbursement.viewDetails, {
      state: {
        requestType: loa.claimType,
        requestId: loa.claimNumber,
        status: loa.status,
      },
    });
  };

  const { memberAccountDetails } = useMemberAccountDetailsStore();

  const renderTable = isMobile ? (
    <>
      {/* <MNMobileDataCard columns={ViewLoaColumnsMobile} data={sampleLoaData} /> */}
      <div className="mm-reimbursement-search mn-flex row item-center between gap-8">
        <IonSearchbar
          placeholder={
            memberAccountDetails?.accountType === "Primary"
              ? "Search claim type or member name"
              : "Search claim type"
          }
          className={`mn-search-input at-search-input ${breakpoint}`}
          onIonInput={({ detail: { value } }) => {
            handleSetPage(1);
            handleSetSearchValue(value ?? "");
          }}
          value={searchValue}
          maxlength={DEFAULT_MAX}
        />
        <MNDataTableFilterV2
          topChkBoxList={claimType}
          bottomChkBoxList={statusType}
          onFilterSubmitted={(filters) => {
            console.log(filters);
            // Handle filter submission
          }}
          handleSelectedSort={(sortOption) => {
            // Handle sort selection
            console.log(sortOption);
          }}
        />
      </div>
      <MNButton
        className={`reimbursement-button ${breakpoint}`}
        onClick={() => {
          goTo(ROUTES_URL.reimbursement.request);
        }}
      >
        <RequestReimbursementIcon className="reimbursement-request-icon" />
        Request Reimbursement
      </MNButton>

      <div className="mn-flex gap-16 column">
        {sampleReimData.map((reim, index) => (
          <MNButton
            key={index}
            className={`mm-reimbursement-view-button`}
            fill="outline"
            onClick={() => handleButtonClick(reim)}
          >
            <div className="mn-flex column gap-4 button-content-wrapper align-left">
              <IonLabel className="mn-text no-weight-16 bold">
                {`${reim.claimType} #${reim.claimNumber}`}
              </IonLabel>
              <IonLabel className="medium mn-key-text-no-weight ellipsis">
                {reim.memberName}
                {/* todo: add isDependent here to remove when dependent login */}
              </IonLabel>
              <IonLabel className="medium mn-key-text-no-weight">
                {reim.dateOfRequest}
              </IonLabel>
            </div>

            <IonLabel
              className={`mn-status-container ${reim.status.toLocaleLowerCase()}`}
            >
              {reim.status}
            </IonLabel>
          </MNButton>
        ))}
      </div>
      <MNPagination
        totalRows={200}
        currentPage={page ?? 1}
        totalPages={10}
        onNextPage={handleNextPage}
        onPrevPage={handlePrevPage}
        onPageClick={handPageClick}
        displayPerPage={10}
      />
    </>
  ) : (
    <>
      {sampleReimData?.length ? (
        <>
          <div
            className={`mm-reimbursement-search mn-flex item-center between ${breakpoint}`}
          >
            <div className="mm-reimbursement-search-left mn-flex row">
              <IonSearchbar
                placeholder={
                  memberAccountDetails?.accountType === "Primary"
                    ? "Search claim type or member name"
                    : "Search claim type"
                }
                className="mn-search-input at-search-input"
                onIonInput={({ detail: { value } }) => {
                  handleSetPage(1);
                  handleSetSearchValue(value ?? "");
                }}
                value={searchValue}
                maxlength={DEFAULT_MAX}
              />

              <MNDataTableFilterV2
                topChkBoxList={claimType}
                bottomChkBoxList={statusType}
                onFilterSubmitted={(filters) => {
                  console.log(filters);
                }}
                handleSelectedSort={(sortOption) => {
                  console.log(sortOption);
                }}
              />
            </div>
            <MNButton
              className={`reimbursement-button ${breakpoint}`}
              onClick={() => {
                goTo(ROUTES_URL.reimbursement.request);
              }}
            >
              <RequestReimbursementIcon className="reimbursement-request-icon" />
              Request Reimbursement
            </MNButton>
            <MNDataTable
              columns={ReimbursementViewColumns}
              data={sampleReimData}
            />
          </div>
          <MNPagination
            totalRows={200}
            currentPage={page ?? 1}
            totalPages={10}
            onNextPage={handleNextPage}
            onPrevPage={handlePrevPage}
            onPageClick={handPageClick}
            displayPerPage={10}
          />
        </>
      ) : (
        renderNoData
      )}
    </>
  );

  console.log(memberAccountDetails?.accountType, "test:");

  return (
    <div className={`reimbursement-ctnr mn-flex column gap-16 ${breakpoint} `}>
      <IonLabel className="custom-form-name mn-font-m bold">
        List of Reimbursements
      </IonLabel>
      {renderTable}
    </div>
  );
};

export default ReimbursementTable;
