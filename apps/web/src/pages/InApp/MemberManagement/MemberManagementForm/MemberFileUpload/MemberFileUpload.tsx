import React, { useEffect, useRef, useState } from "react";
import "./MemberFileUpload.scss";
import { useBreakpoint } from "utils/global";
import {
  FileIcon,
  SuccessStarsIcon,
  SuccessOutlinedGray,
  XLSIcon,
  FileIconError,
} from "assets/index";
import { trashOutline } from "ionicons/icons";
import { IonIcon, IonProgressBar } from "@ionic/react";

import FileRemovalConfirmation from "../FileRemovalConfirmation/FileRemovalConfirmation";
import { useMNDialogStore } from "components/MNDialog/store";

import { useMemberManagementStore } from "../../store";
import { exportMemberBatchUploadResult } from "services/memberManagement";

const MemberFileUpload: React.FC<{
  batch_id: string;
  uploadError: string | null;
  setUploadError: (error: string | null) => void;
}> = ({ batch_id, uploadError, setUploadError }) => {
  const breakpoint = useBreakpoint();
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [hasSelected, setHasSelected] = useState<File | null>(null);
  const [hasExceededSize, setHasExceededSize] = useState(false);
  const { showDialog, hideDialog } = useMNDialogStore();

  useEffect(() => {
    return () => {
      setIsDragOver(false);
      setHasSelected(null);
      setHasExceededSize(false);
      resetUploadStore();
    };
  }, []);

  const {
    onFileSelected,
    onFileError,
    isSubmitted,
    setIsSubmitted,
    uploadingOnprogress,
    setUploadCompleted,
    uploadCompleted,
    setUploadingOnprogress,
    resetUploadStore,
    memberResult,
    progressValue,
  } = useMemberManagementStore();

  // Handle drag events to update styling
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
      // Clear the drag data cache (for security reasons)
      e.dataTransfer.clearData();
    }
  };

  // Validate and send the file to the parent component
  const processFile = (file: File) => {
    if (!file.name.endsWith(".xlsx")) {
      console.error("Please upload a valid .xlsx file.");
      return;
    }

    setHasSelected(file);
    onFileSelected && onFileSelected(file);

    // get size error
    setHasExceededSize(
      formatBytes(file?.size).size > 25 && formatBytes(file?.size).unit === "MB"
    );
  };

  // Open the file browser when the text is clicked
  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  // Handle file selection via the hidden input element
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processFile(file);
    }
  };

  const removeSelectedFile = () => {
    setHasSelected(null);
    setHasExceededSize(false);
    resetUploadStore();
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    hideDialog();
  };

  /**
   * Helper function to convert bytes to a human readable format.
   * For example, 1024 becomes "1 KB", etc.
   */
  const formatBytes = (
    bytes: number,
    decimals = 2
  ): { size: number; unit: string } => {
    if (bytes === 0) return { size: 0, unit: "Bytes" };
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const fileSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

    // has an error if exceeds 25mb
    // setHasExceededSize(i === 2 && fileSize > 25);

    return {
      size: fileSize,
      unit: sizes[i],
    };
  };

  useEffect(() => {
    onFileError && onFileError(hasExceededSize);
  }, [hasExceededSize]);

  // progress bar
  useEffect(() => {
    if (isSubmitted && progressValue >= 1) {
      setIsSubmitted(false);
      setUploadCompleted(true);
      setUploadingOnprogress(false);
    }
  }, [isSubmitted, progressValue]);

  const FileUploadStatus = () => {
    if (uploadingOnprogress) {
      return <span className="file-status">Uploading..</span>;
    } else if (uploadCompleted && memberResult?.invalidRecords) {
      return (
        <span className="file-status-error">
          <SuccessOutlinedGray />
          Upload complete but with errors.
        </span>
      );
    } else if (uploadCompleted) {
      return (
        <span className="file-status-success">
          <SuccessStarsIcon /> Upload success!
        </span>
      );
    }
  };

  const downloadUploadedMemberResult = async () => {
    const result = await exportMemberBatchUploadResult({ batch_id });
    console.info("---------", result?.data);
    const url = result?.data?.downloadUrls;
    window.open(url, "_blank");
  };

  return (
    <div
      className={`member-file-upload-container ${breakpoint} ${
        isDragOver ? "drag-over" : ""
      }`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {!hasSelected?.name ? (
        <div className="drag-drop-file-content">
          <p className="drag-drop-file-text">
            <XLSIcon />
            Drop your file here, or
          </p>

          <p className="browse-file" onClick={handleBrowseClick}>
            click here to browse.
          </p>
        </div>
      ) : (
        <div className="selected-file-container">
          <div
            className={`member-selected-file ${
              hasExceededSize || uploadError ? "has-error" : ""
            } `}
          >
            <div className="file-content">
              <div className="file-content-desc">
                <div className="file-icon">
                  {hasExceededSize || uploadError ? (
                    <FileIconError />
                  ) : (
                    <FileIcon />
                  )}
                </div>
                <div className="file-title">
                  <span className="filename">{hasSelected?.name}</span>
                  <span className="filesize">
                    {formatBytes(hasSelected?.size).size +
                      " " +
                      formatBytes(hasSelected?.size).unit}
                  </span>
                </div>
              </div>

              <div className="file-cta">
                <FileUploadStatus />

                {!uploadingOnprogress && !uploadCompleted && (
                  <IonIcon
                    src={trashOutline}
                    color="danger"
                    className="file-cta-btn"
                    onClick={() => {
                      if (!hasExceededSize) {
                        showDialog({
                          hideCloseBtn: true,
                          dialogComponent: (
                            <FileRemovalConfirmation
                              onConfirm={removeSelectedFile}
                            />
                          ),
                        });
                      } else {
                        // just remove if there is an error encounter
                        removeSelectedFile();
                      }
                    }}
                  />
                )}
              </div>
            </div>

            {!uploadError &&
              (isSubmitted || uploadingOnprogress || uploadCompleted) && (
                <div className="uploading-progress">
                  <IonProgressBar
                    value={progressValue}
                    className="progress-bar-upload"
                  ></IonProgressBar>
                  <div className="progress-percentage">
                    {(progressValue * 100).toFixed(0)}%
                  </div>
                </div>
              )}
          </div>
          {hasExceededSize && (
            <div className="file-error">File exceeds 25MB</div>
          )}

          {uploadCompleted && (
            <div className="upload-result">
              <div className="upload-result-row">
                <div className="upload-result-cols">
                  <div className="result-count-value has-valid-value">
                    {memberResult?.validRecords} / {memberResult?.totalRecords}
                  </div>
                  <div className="result-valid-desc">Valid Rows</div>
                </div>
                <div className="upload-result-cols">
                  <div
                    className={`result-count-value ${
                      memberResult?.invalidRecords ? "has-invalid-value" : ""
                    }`}
                  >
                    {memberResult?.invalidRecords} /{" "}
                    {memberResult?.totalRecords}
                  </div>
                  <div className="result-valid-desc">Invalid Rows</div>
                </div>
              </div>

              <div className="result-message">
                {memberResult?.invalidRecords ? (
                  <>
                    <div className="msg-note">Note:</div>
                    <div>
                      Only valid rows will be processed for upload. For any rows
                      with errors, you can{" "}
                      <span
                        className="msg-link"
                        onClick={downloadUploadedMemberResult}
                      >
                        download the error report
                      </span>{" "}
                      to review the issues and reupload a corrected version.
                    </div>
                  </>
                ) : (
                  <>
                    <div className="msg-note">Note:</div>
                    <div>
                      Only valid rows will be processed for upload. Click here
                      to{" "}
                      <span
                        className="msg-link"
                        onClick={downloadUploadedMemberResult}
                      >
                        view the detailed results.
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      <input
        type="file"
        accept=".xlsx"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        style={{ display: "none" }}
      />
      <div className="file-error">{uploadError}</div>
    </div>
  );
};

export default MemberFileUpload;
