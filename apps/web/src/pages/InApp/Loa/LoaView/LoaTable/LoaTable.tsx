import { IonLabel, IonSearchbar } from "@ionic/react";
import {
  LoaRequestIcon,
  NoLoaFound,
  // NoResultsLoaReimbursement,
} from "assets/index";
import { MNButton } from "components/MNButton/MNButton";
// import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useBreakpoint } from "utils/global";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { DEFAULT_MAX } from "utils/lib/validations";
import "./LoaTable.scss";
// import MNDataTable from "components/Table/MNDataTable/MNDataTable";
// import { ViewLoaColumns } from "./Columns";
// import { useEffect } from "react";
import { iLoaDetails } from "types/Loa/Loa";
import MNPagination from "components/MNPagination/MNPagination";
import MNNoDataAvailable from "components/MNNoDataAvailable/MNNoDataAvailable";
import MNDataTableFilterV2 from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import { ViewLoaColumns } from "./Columns";
import { useNavigateAnimation } from "utils/hooks/useNavigateAnimation";
import ROUTES_URL from "routes/constants/routes";
import { useNavigate } from "react-router-dom";
import {
  allowAlphaNumericWithSymbols,
  handlePasteAlphaNumericWithSymbols,
} from "utils/lib/common";
// import MNNoResultsAvailable from "components/MNNoResultsAvailable/MNNoResultsAvailable";

const sampleLoaData: iLoaDetails[] = [
  // {
  //   memberName: "Joshua Miguel Abordo",
  //   accountType: "Primary",
  //   claimType: "Procedure",
  //   claimNumber: "4001",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Submitted",
  // },
  // {
  //   memberName: "Jane Smith",
  //   accountType: "Dependent",
  //   claimType: "Consultation",
  //   claimNumber: "4002",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Approved",
  // },
  // {
  //   memberName: "Mike Johnson",
  //   accountType: "Primary",
  //   claimType: "Procedure",
  //   claimNumber: "4003",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Declined",
  // },
  // {
  //   memberName: "Jane Smith",
  //   accountType: "Dependent",
  //   claimType: "Consultation",
  //   claimNumber: "4005",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Approved",
  // },
  // {
  //   memberName: "Jane Smith",
  //   accountType: "Dependent",
  //   claimType: "Consultation",
  //   claimNumber: "4006",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Approved",
  // },
  // //
  // {
  //   memberName: "Mike Johnson",
  //   accountType: "Primary",
  //   claimType: "Procedure",
  //   claimNumber: "4007",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Declined",
  // },
  // {
  //   memberName: "Mike Johnson",
  //   accountType: "Primary",
  //   claimType: "Procedure",
  //   claimNumber: "4008",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Declined",
  // },
  // {
  //   memberName: "Mike Johnson",
  //   accountType: "Primary",
  //   claimType: "Procedure",
  //   claimNumber: "4009",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Declined",
  // },
  // {
  //   memberName: "Mike Johnson",
  //   accountType: "Primary",
  //   claimType: "Procedure",
  //   claimNumber: "4010",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Declined",
  // },
  // {
  //   memberName: "Mike Johnson",
  //   accountType: "Primary",
  //   claimType: "Procedure",
  //   claimNumber: "4011",
  //   dateOfRequest: "29-JAN-2025",
  //   status: "Declined",
  // },
];

const coverageType = [
  {
    categoryFilterLabel: "Coverage Type",
    categoriesCheck: [
      {
        label: `Procedure`,
        name: "procedure",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Consultation`,
        name: "consultation",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Maternity`,
        name: "maternity",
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
        label: `Approved`,
        name: "approved",
        className: "ion-no-padding ion-no-margin",
      },
      {
        label: `Submitted`,
        name: "submitted",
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

const LoaTable = () => {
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
  const { goTo } = useNavigateAnimation();
  const navigate = useNavigate();

  // useEffect(() => {
  //   console.log(`ismobile: ${isMobile}`);
  //   console.log("breakpoint:", breakpoint);
  // }, [isMobile, breakpoint]);

  const renderNoData = (
    <>
      <div className="mn-flex gap-8 column loa-no-data">
        <MNNoDataAvailable
          icon={<NoLoaFound />}
          text="No reimbursement request available."
          isLoaReimbursement={true}
          isLoa={true}
        />
      </div>
    </>
  );

  // const renderNoResults = (
  //   <>
  //     <div className="mn-flex gap-8 column loa-no-data">
  //       <MNNoResultsAvailable
  //         icon={<NoResultsLoaReimbursement />}
  //         text="No results found."
  //         description="Please adjust your search criteria and filters, then try again."
  //         isLoaReimbursement={true}
  //       />
  //     </div>
  //   </>
  // );

  const handleButtonClick = (loa: iLoaDetails) => {
    navigate(ROUTES_URL.reimbursement.viewDetails, {
      state: {
        requestType: loa.claimType,
        requestId: loa.claimNumber,
        status: loa.status,
      },
    });
  };

  const searchbar = (
    <IonSearchbar
      placeholder="Search Member Name"
      className={`mn-search-input at-search-input ${breakpoint}`}
      value={searchValue}
      maxlength={DEFAULT_MAX}
      onKeyDown={allowAlphaNumericWithSymbols}
      onPaste={handlePasteAlphaNumericWithSymbols}
      onIonInput={({ detail: { value } }) => {
        handleSetPage(1);
        handleSetSearchValue(value ?? "");
      }}
    />
  );

  const filter = (
    <MNDataTableFilterV2
      topChkBoxList={coverageType}
      bottomChkBoxList={statusType}
      hideDateRange
      onFilterSubmitted={(filters) => console.log(filters)}
      handleSelectedSort={(sortOption) => console.log(sortOption)}
    />
  );

  const requestButton = (
    <MNButton
      className={`loa-button ${breakpoint}`}
      onClick={() => goTo(ROUTES_URL.loa.request)}
    >
      <LoaRequestIcon className="loa-request-icon" />
      Request LOA
    </MNButton>
  );

  const pagination = (
    <MNPagination
      totalRows={200}
      currentPage={page ?? 1}
      totalPages={10}
      displayPerPage={10}
      onNextPage={handleNextPage}
      onPrevPage={handlePrevPage}
      onPageClick={handPageClick}
    />
  );

  const renderTable = (
    <>
      <div
        className={
          isMobile
            ? "mm-loa-search mn-flex row item-center between gap-8"
            : "mm-loa-search mn-flex item-center between"
        }
      >
        {isMobile ? (
          <>
            {searchbar}
            {filter}
            {requestButton}
          </>
        ) : (
          <>
            <div className="mm-loa-search-left mn-flex row">
              {searchbar}
              {filter}
            </div>
            {requestButton}
          </>
        )}
      </div>

      {sampleLoaData?.length ? (
        isMobile ? (
          <div className="mn-flex gap-16 column">
            {sampleLoaData.map((loa, index) => (
              <MNButton
                key={index}
                className="mm-loa-view-button"
                fill="outline"
                onClick={() => handleButtonClick(loa)}
              >
                <div className="mn-flex column gap-4 button-content-wrapper align-left">
                  <IonLabel className="mn-text no-weight-16 bold">
                    {`${loa.claimType} #${loa.claimNumber}`}
                  </IonLabel>
                  <IonLabel className="medium mn-key-text-no-weight ellipsis">
                    {loa.memberName}
                  </IonLabel>
                  <IonLabel className="medium mn-key-text-no-weight">
                    {loa.accountType}
                  </IonLabel>
                  <IonLabel className="medium mn-key-text-no-weight">
                    {loa.dateOfRequest}
                  </IonLabel>
                </div>
                <IonLabel
                  className={`mn-status-container ${loa.status.toLowerCase()}`}
                >
                  {loa.status}
                </IonLabel>
              </MNButton>
            ))}
            {pagination}
          </div>
        ) : (
          <>
            <MNDataTable columns={ViewLoaColumns} data={sampleLoaData} />
            {pagination}
          </>
        )
      ) : (
        renderNoData
      )}
    </>
  );

  return (
    <div className={`mm-view-loa mn-flex column gap-16 ${breakpoint} `}>
      <IonLabel className="custom-form-name mn-font-m bold">
        List of LOAs
      </IonLabel>
      {renderTable}
    </div>
  );
};

export default LoaTable;
