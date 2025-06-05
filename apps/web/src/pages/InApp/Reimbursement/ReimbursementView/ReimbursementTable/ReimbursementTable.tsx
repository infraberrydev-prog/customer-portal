import { IonLabel, IonSearchbar } from "@ionic/react";
import { MNButton } from "components/MNButton/MNButton";
import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useBreakpoint } from "utils/global";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { DEFAULT_MAX } from "utils/lib/validations";
// import "./LoaTable.scss";
import MNDataTable from "components/Table/MNDataTable/MNDataTable";
import { ReimbursementViewColumns } from "./Columns";
import { useEffect } from "react";
import MNPagination from "components/MNPagination/MNPagination";
import { iReimbursementDetails } from "types/Reimbursement/Reimbursement";
import "./ReimbursementTable.scss";
import { useNavigate } from "react-router-dom";
import ROUTES_URL from "routes/constants/routes";
import { RequestReimbursementIcon } from "assets/index";

const sampleLoaData: iReimbursementDetails[] = [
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

  useEffect(() => {
    console.log(`ismobile: ${isMobile}`);
    console.log("breakpoint:", breakpoint);
  }, [isMobile, breakpoint]);

  const handleButtonClick = (loa: iReimbursementDetails) => {
    navigate(ROUTES_URL.reimbursementRequest.viewDetails, {
      state: {
        requestType: loa.claimType,
        requestId: loa.claimNumber,
        status: loa.status,
      },
    });
  };

  const renderTable = isMobile ? (
    <>
      {/* <MNMobileDataCard columns={ViewLoaColumnsMobile} data={sampleLoaData} /> */}
      <div className="reimbursement-search mn-flex column item-center between gap-8">
        <IonSearchbar
          placeholder="Search Member Name"
          className="mn-search-input at-search-input"
          onIonInput={({ detail: { value } }) => {
            handleSetPage(1);
            handleSetSearchValue(value ?? "");
          }}
          value={searchValue}
          maxlength={DEFAULT_MAX}
        />

        <MNDataTableFilter
          onFilterSubmitted={(filters) => {
            console.log(filters);
            // Handle filter submission
          }}
          handleSelectedSort={(sortOption) => {
            // Handle sort selection
            console.log(sortOption);
          }}
        ></MNDataTableFilter>

        <MNButton
          className={`reim-button ${breakpoint}`}
          onClick={() => console.log()}
        >
          <RequestReimbursementIcon className="loa-request-icon" />
          Request Reimbursement
        </MNButton>
      </div>
      <div className="mn-flex gap-16 column">
        {sampleLoaData.map((loa, index) => (
          <MNButton
            key={index}
            className={`mm-loa-view-button`}
            fill="outline"
            onClick={() => handleButtonClick(loa)}
          >
            <div className="mn-flex column gap-4 button-content-wrapper align-left">
              <IonLabel className="mn-text no-weight-16 bold">
                {`${loa.claimType} #${loa.claimNumber}`}
              </IonLabel>
              <IonLabel className="medium mn-key-text-no-weight ellipsis">
                {loa.memberName}
                {/* todo: add isDependent here to remove when dependent login */}
              </IonLabel>
              <IonLabel className="medium mn-key-text-no-weight">
                {loa.dateOfRequest}
              </IonLabel>
            </div>

            <IonLabel
              className={`mn-status-container ${loa.status.toLocaleLowerCase()}`}
            >
              {loa.status}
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
      ></MNPagination>
    </>
  ) : (
    <>
      <div className="reimbursement-search mn-flex item-center between">
        <div className="mm-loa-search-left mn-flex row">
          <IonSearchbar
            placeholder="Search Member Name"
            className="mn-search-input at-search-input"
            onIonInput={({ detail: { value } }) => {
              handleSetPage(1);
              handleSetSearchValue(value ?? "");
            }}
            value={searchValue}
            maxlength={DEFAULT_MAX}
          />

          <MNDataTableFilter
            onFilterSubmitted={(filters) => {
              console.log(filters);
              // Handle filter submission
            }}
            handleSelectedSort={(sortOption) => {
              // Handle sort selection
              console.log(sortOption);
            }}
          ></MNDataTableFilter>
        </div>

        <MNButton
          className={`reim-button ${breakpoint}`}
          onClick={() => console.log()}
        >
          <RequestReimbursementIcon className="loa-request-icon" />
          Request Reimbursement
        </MNButton>
      </div>
      <MNDataTable columns={ReimbursementViewColumns} data={sampleLoaData} />

      <MNPagination
        totalRows={200}
        currentPage={page ?? 1}
        totalPages={10}
        onNextPage={handleNextPage}
        onPrevPage={handlePrevPage}
        onPageClick={handPageClick}
        displayPerPage={10}
      ></MNPagination>
    </>
  );

  return (
    <div className={`reimbursement-ctnr mn-flex column gap-16 ${breakpoint} `}>
      <IonLabel className="custom-form-name mn-font-m bold">List of</IonLabel>
      {renderTable}
    </div>
  );
};

export default ReimbursementTable;
