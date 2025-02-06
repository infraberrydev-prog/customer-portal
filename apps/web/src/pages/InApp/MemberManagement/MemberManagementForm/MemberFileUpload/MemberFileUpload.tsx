import React, { useEffect, useRef, useState } from "react";
import "./MemberFileUpload.scss";
import { useBreakpoint } from "utils/global";
import { FileIcon } from "assets/index";
import { trashOutline } from "ionicons/icons";
import { IonIcon, IonProgressBar } from "@ionic/react";

import FileRemovalConfirmation from "../FileRemovalConfirmation/FileRemovalConfirmation";
import { useMNDialogStore } from "components/MNDialog/store";

import { useMemberManagementStore } from "../../MemberManagementTable/store";

const MemberFileUpload: React.FC = () => {
  const breakpoint = useBreakpoint();
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [hasSelected, setHasSelected] = useState<File | null>(null);
  const [hasExceededSize, setHasExceededSize] = useState(false);
  const [progressValue, setProgressValue] = useState<number>(0);
  const { showDialog, hideDialog } = useMNDialogStore();
  const {
    onFileSelected,
    onFileError,
    isSubmitted,
    setIsSubmitted,
    uploadingOnprogress,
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
    onFileSelected(null);
    onFileError(false);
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
    if (isSubmitted) {
      const interval = setTimeout(() => {
        setProgressValue((prevProgress) => prevProgress + 0.01);
      }, 50);

      if (progressValue >= 1) {
        clearInterval(interval);
        setIsSubmitted(false);
      }
      return () => clearInterval(interval);
    }
  }, [isSubmitted, progressValue]);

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
        <>
          <p className="drag-drop-file-text">
            Drag and drop your <code>.xlsx</code> file here or
          </p>

          <p className="browse-file" onClick={handleBrowseClick}>
            click here to browse.
          </p>
        </>
      ) : (
        <div className="selected-file-container">
          <div
            className={`member-selected-file ${
              hasExceededSize ? "has-error" : ""
            }`}
          >
            <div className="file-content">
              <div className="file-content-desc">
                <div className="file-icon">
                  <FileIcon />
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
                <IonIcon
                  src={trashOutline}
                  color="danger"
                  className="file-cta-btn"
                  onClick={() => {
                    showDialog({
                      dialogComponent: (
                        <FileRemovalConfirmation
                          onConfirm={removeSelectedFile}
                        />
                      ),
                    });
                  }}
                />
              </div>
            </div>

            {(isSubmitted || uploadingOnprogress) && (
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
        </div>
      )}

      <input
        type="file"
        accept=".xlsx"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        style={{ display: "none" }}
      />
    </div>
  );
};

export default MemberFileUpload;
