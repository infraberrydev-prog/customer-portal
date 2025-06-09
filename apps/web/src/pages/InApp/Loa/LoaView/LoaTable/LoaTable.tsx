import { IonLabel, IonSearchbar } from "@ionic/react";
import { LoaRequestIcon } from "assets/index";
import { MNButton } from "components/MNButton/MNButton";
// import MNDataTableFilter from "components/Table/MNDataTableFilter/MNDataTableFilter";
import { useMNTableUtil } from "components/Table/useMNTableUtil";
import { useBreakpoint } from "utils/global";
import { useMNPagination } from "utils/hooks/useMNPagination";
import { DEFAULT_MAX } from "utils/lib/validations";
import "./LoaTable.scss";
// import MNDataTable from "components/Table/MNDataTable/MNDataTable";
// import { ViewLoaColumns } from "./Columns";
import { useEffect } from "react";
import { iLoaDetails } from "types/Loa/Loa";
import MNPagination from "components/MNPagination/MNPagination";
import MNDataTableFilterV2 from "components/Table/MNDataTableFilterV2/MNDataTableFilterV2";
import { iCategoryType } from "components/Table/MNDataTableFilter/MNDataTableFilter";

const sampleLoaData: iLoaDetails[] = [
  {
    memberName: "Joshua Miguel Abordo",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4001",
    dateOfRequest: "29-JAN-2025",
    status: "Submitted",
  },
  {
    memberName: "Jane Smith",
    accountType: "Dependent",
    claimType: "Consultation",
    claimNumber: "4002",
    dateOfRequest: "29-JAN-2025",
    status: "Approved",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4003",
    dateOfRequest: "29-JAN-2025",
    status: "Declined",
  },
  {
    memberName: "Jane Smith",
    accountType: "Dependent",
    claimType: "Consultation",
    claimNumber: "4005",
    dateOfRequest: "29-JAN-2025",
    status: "Approved",
  },
  {
    memberName: "Jane Smith",
    accountType: "Dependent",
    claimType: "Consultation",
    claimNumber: "4006",
    dateOfRequest: "29-JAN-2025",
    status: "Approved",
  },
  //
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4007",
    dateOfRequest: "29-JAN-2025",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4008",
    dateOfRequest: "29-JAN-2025",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4009",
    dateOfRequest: "29-JAN-2025",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4010",
    dateOfRequest: "29-JAN-2025",
    status: "Declined",
  },
  {
    memberName: "Mike Johnson",
    accountType: "Primary",
    claimType: "Procedure",
    claimNumber: "4011",
    dateOfRequest: "29-JAN-2025",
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

  useEffect(() => {
    console.log(`ismobile: ${isMobile}`);
    console.log("breakpoint:", breakpoint);
  }, [isMobile, breakpoint]);

  // const renderTable = isMobile ? (
  //   <>
  //     {/* <MNMobileDataCard columns={ViewLoaColumnsMobile} data={sampleLoaData} /> */}
  //     <div className="mm-loa-search mn-flex column item-center between gap-8">
  //       <IonSearchbar
  //         placeholder="Search Member Name"
  //         className="mn-search-input at-search-input"
  //         onIonInput={({ detail: { value } }) => {
  //           handleSetPage(1);
  //           handleSetSearchValue(value ?? "");
  //         }}
  //         value={searchValue}
  //         maxlength={DEFAULT_MAX}
  //       />

  //       <MNDataTableFilterV2
  //         categoryChkBoxList={claimType}
  //         statusChkBoxList={statusType}
  //         onFilterSubmitted={(filters) => {
  //           console.log(filters);
  //           // Handle filter submission
  //         }}
  //         handleSelectedSort={(sortOption) => {
  //           // Handle sort selection
  //           console.log(sortOption);
  //         }}
  //       ></MNDataTableFilterV2>

  //       <MNButton
  //         className={`loa-button ${breakpoint}`}
  //         onClick={() => console.log()}
  //       >
  //         <LoaRequestIcon className="loa-request-icon" />
  //         Request LOA
  //       </MNButton>
  //     </div>
  //     <div className="mn-flex gap-16 column">
  //       {sampleLoaData.map((loa, index) => (
  //         <MNButton
  //           key={index}
  //           className={`mm-loa-view-button`}
  //           fill="outline"
  //           onClick={() => console.log(loa.claimNumber)}
  //         >
  //           <div className="mn-flex column gap-4 button-content-wrapper align-left">
  //             <IonLabel className="mn-text no-weight-16 bold">
  //               {`${loa.claimType} #${loa.claimNumber}`}
  //             </IonLabel>
  //             <IonLabel className="medium mn-key-text-no-weight ellipsis">
  //               {loa.memberName}
  //             </IonLabel>
  //             <IonLabel className="medium mn-key-text-no-weight">
  //               {loa.accountType}
  //             </IonLabel>
  //             <IonLabel className="medium mn-key-text-no-weight">
  //               {loa.dateOfRequest}
  //             </IonLabel>
  //           </div>

  //           <IonLabel
  //             className={`mn-status-container ${loa.status.toLocaleLowerCase()}`}
  //           >
  //             {loa.status}
  //           </IonLabel>
  //         </MNButton>
  //       ))}
  //     </div>
  //     <MNPagination
  //       totalRows={200}
  //       currentPage={page ?? 1}
  //       totalPages={10}
  //       onNextPage={handleNextPage}
  //       onPrevPage={handlePrevPage}
  //       onPageClick={handPageClick}
  //       displayPerPage={10}
  //     ></MNPagination>
  //   </>
  // ) : (
  //   <>
  //     <div className="mm-loa-search mn-flex item-center between">
  //       <div className="mm-loa-search-left mn-flex row">
  //         <IonSearchbar
  //           placeholder="Search Member Name"
  //           className="mn-search-input at-search-input"
  //           onIonInput={({ detail: { value } }) => {
  //             handleSetPage(1);
  //             handleSetSearchValue(value ?? "");
  //           }}
  //           value={searchValue}
  //           maxlength={DEFAULT_MAX}
  //         />

  //         <MNDataTableFilter
  //           categoryChkBoxList={claimType}
  //           onFilterSubmitted={(filters) => {
  //             console.log(filters);
  //             // Handle filter submission
  //           }}
  //           handleSelectedSort={(sortOption) => {
  //             // Handle sort selection
  //             console.log(sortOption);
  //           }}
  //         ></MNDataTableFilter>
  //       </div>

  //       <MNButton
  //         className={`loa-button ${breakpoint}`}
  //         onClick={() => console.log()}
  //       >
  //         <LoaRequestIcon className="loa-request-icon" />
  //         Request LOA
  //       </MNButton>
  //     </div>
  //     <MNDataTable columns={ViewLoaColumns} data={sampleLoaData} />

  //     <MNPagination
  //       totalRows={200}
  //       currentPage={page ?? 1}
  //       totalPages={10}
  //       onNextPage={handleNextPage}
  //       onPrevPage={handlePrevPage}
  //       onPageClick={handPageClick}
  //       displayPerPage={10}
  //     ></MNPagination>
  //   </>
  // );

  const renderTable = (
    <>
      {/* <MNMobileDataCard columns={ViewLoaColumnsMobile} data={sampleLoaData} /> */}
      <div className="mm-loa-search mn-flex row item-center between gap-8">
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

        <MNDataTableFilterV2
          categoryChkBoxList={claimType}
          statusChkBoxList={statusType}
          hideDateRange={true}
          onFilterSubmitted={(filters) => {
            console.log(filters);
            // Handle filter submission
          }}
          handleSelectedSort={(sortOption) => {
            // Handle sort selection
            console.log(sortOption);
          }}
        ></MNDataTableFilterV2>

        <MNButton
          className={`loa-button ${breakpoint}`}
          onClick={() => console.log()}
        >
          <LoaRequestIcon className="loa-request-icon" />
          Request LOA
        </MNButton>
      </div>
      <div className="mn-flex gap-16 column">
        {sampleLoaData.map((loa, index) => (
          <MNButton
            key={index}
            className={`mm-loa-view-button`}
            fill="outline"
            onClick={() => console.log(loa.claimNumber)}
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
