import React, { useRef, useState, useEffect } from "react";
import { IonIcon, IonLabel } from "@ionic/react";
import { trashOutline } from "ionicons/icons";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";
import { useMNDialogStore } from "components/MNDialog/store";
import { FileIcon, FileIconError } from "assets/index";
import FileRemovalConfirmation from "pages/InApp/MemberManagement/MemberManagementForm/FileRemovalConfirmation/FileRemovalConfirmation";
import "./MNFormFileInput.scss";
import { useBreakpoint } from "utils/global";
import { isEmpty } from "lodash";
import MNThumbnailPhotoPreview from "components/MNThumbnailPhotoPreview/MNThumbnailPhotoPreview";

export interface MNFormFileInputProps {
  name: string;
  maxSize?: number;
  acceptedFileTypes?: string[];
  label?: string;
  successMsg?: string;
  errorMsg?: string;
  onFileSelected?: (file: File) => void;
  onFileRemoved?: (file: File | null) => void;
  onFileError?: (hasError: boolean) => void;
  rules?: RegisterOptions;
  showRequiredMarker?: boolean;
  showOptionalMarker?: boolean;
  previousImageUrl?: string | null;
}

const MNFormFileInput: React.FC<MNFormFileInputProps> = ({
  name,
  maxSize = 5,
  acceptedFileTypes = [".jpg", ".jpeg", ".png"],
  label,
  onFileSelected,
  onFileRemoved,
  rules,
  showRequiredMarker,
  showOptionalMarker,
  previousImageUrl,
}) => {
  const breakpoint = useBreakpoint();
  const [isDragOver, setIsDragOver] = useState(false);
  const {
    control,
    setValue,
    formState: { errors },
    setError,
    clearErrors,
  } = useFormContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [hasSelected, setHasSelected] = useState<File | null>(null);
  const [hasExceededSize, setHasExceededSize] = useState(false);
  const { showDialog, hideDialog } = useMNDialogStore();
  const [showFileUpload, setShowFileUpload] = useState(false);

  useEffect(() => {
    return () => {
      setIsDragOver(false);
      setHasSelected(null);
      setHasExceededSize(false);
    };
  }, []);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processFile(file);
    }
  };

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

  const processFile = (file: File) => {
    const isValidType = acceptedFileTypes.some((type) =>
      file.name.endsWith(type)
    );
    if (!isValidType) {
      setError(name, {
        type: "manual",
        message: `Invalid file type. Only the following types are allowed: ${acceptedFileTypes.join(
          ", "
        )}`,
      });
      return;
    }

    const fileSize = formatBytes(file.size);

    setHasExceededSize(fileSize.size > maxSize && fileSize.unit === "MB");
    setHasSelected(file);
    setValue(name, file);
    onFileSelected && onFileSelected(file);
  };

  const formatBytes = (bytes: number): { size: number; unit: string } => {
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return {
      size: parseFloat((bytes / Math.pow(k, i)).toFixed(2)),
      unit: sizes[i],
    };
  };

  const removeSelectedFile = () => {
    onFileRemoved && onFileRemoved(hasSelected);
    setHasSelected(null);
    setValue(name, null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    hideDialog();
  };

  // Clear errors when file is selected successfully
  useEffect(() => {
    if (hasSelected) {
      clearErrors(name); // Clear errors when a valid file is selected
    }
  }, [hasSelected, clearErrors, name]);

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={() => (
        <div>
          {!isEmpty(label) && (
            <IonLabel className={`mn-input-label ${breakpoint}`}>
              {label}
              {rules !== undefined &&
              rules.required !== undefined &&
              showRequiredMarker ? (
                <span className="required">*</span>
              ) : showOptionalMarker ? (
                <span className="optional">(optional)</span>
              ) : (
                <></>
              )}
            </IonLabel>
          )}
          <div
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`file-upload-container ${breakpoint} ${
              isDragOver ? "drag-over" : ""
            }`}
          >
            <div className="file-upload-content">
              {!showFileUpload &&
              previousImageUrl &&
              !isEmpty(previousImageUrl) ? (
                <div className="selected-file-container">
                  <div className="selected-file">
                    <div className="file-content">
                      <div className="file-content-desc">
                        <div className="file-icon">
                          <FileIcon />
                        </div>
                        <div className="file-title">
                          <MNThumbnailPhotoPreview
                            image={previousImageUrl || ""}
                            title={name}
                            className="profile-image-thumbnails"
                          />
                        </div>
                      </div>
                      <div className="file-cta">
                        <IonIcon
                          src={trashOutline}
                          color="danger"
                          className="file-cta-btn"
                          onClick={() => {
                            showDialog({
                              hideCloseBtn: true,
                              dialogComponent: (
                                <FileRemovalConfirmation
                                  onConfirm={() => {
                                    setValue(name, null);
                                    setShowFileUpload(true);
                                    hideDialog();
                                    onFileRemoved && onFileRemoved(hasSelected);
                                  }}
                                />
                              ),
                            });
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {!hasSelected?.name ? (
                    <div className="file-upload-content">
                      <div className="drag-drop-file-content">
                        <p className="drag-drop-file-text">
                          Drop your file here, or
                        </p>
                        <p
                          className="browse-file"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          click here to browse.
                        </p>
                      </div>
                      <div>
                        <small className="file-size-text">
                          PNG or JPG (maximum file size 5MB)
                        </small>
                      </div>
                    </div>
                  ) : (
                    <div className="selected-file-container">
                      <div
                        className={`selected-file ${
                          hasExceededSize ? "has-error" : ""
                        }`}
                      >
                        <div className="file-content">
                          <div className="file-content-desc">
                            <div className="file-icon">
                              {hasExceededSize || !isEmpty(errors) ? (
                                <FileIconError />
                              ) : (
                                <FileIcon />
                              )}
                            </div>
                            <div className="file-title">
                              <span className="filename">
                                {hasSelected?.name}
                              </span>
                              <span className="filesize">
                                {formatBytes(hasSelected?.size).size}{" "}
                                {formatBytes(hasSelected?.size).unit}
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
                                  hideCloseBtn: true,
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
                      </div>

                      {hasExceededSize && (
                        <div className="file-error">
                          File exceeds {maxSize}MB
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            <input
              type="file"
              accept={acceptedFileTypes.join(",")}
              ref={fileInputRef}
              onChange={handleFileInputChange}
              style={{ display: "none" }}
            />
          </div>
          {errors[name] && (
            <div className="file-error">{String(errors[name]?.message)}</div>
          )}
        </div>
      )}
    />
  );
};

export default MNFormFileInput;
