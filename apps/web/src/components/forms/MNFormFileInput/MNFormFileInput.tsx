import React, { useRef, useState, useEffect } from "react";
import { IonIcon, IonLabel } from "@ionic/react";
import { trashOutline } from "ionicons/icons";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";
import { useMNDialogStore } from "components/MNDialog/store";
import { FileIcon } from "assets/index";
import FileRemovalConfirmation from "pages/InApp/MemberManagement/MemberManagementForm/FileRemovalConfirmation/FileRemovalConfirmation";
import "./MNFormFileInput.scss";
import { useBreakpoint } from "utils/global";
import { isEmpty } from "lodash";

export interface MNFormFileInputProps {
  name: string;
  maxSize?: number;
  acceptedFileTypes?: string[];
  label?: string;
  successMsg?: string;
  errorMsg?: string;
  onFileSelected?: (file: File) => void;
  onFileError?: (hasError: boolean) => void;
  rules?: RegisterOptions;
  showRequiredMarker?: boolean;
  showOptionalMarker?: boolean;
}

const MNFormFileInput: React.FC<MNFormFileInputProps> = ({
  name,
  maxSize = 5,
  acceptedFileTypes = [".jpg", ".jpeg", ".png"],
  label,
  onFileSelected,
  rules,
  showRequiredMarker,
  showOptionalMarker,
}) => {
  const breakpoint = useBreakpoint();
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

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processFile(file);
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
    if (fileSize.size > maxSize && fileSize.unit === "MB") {
      setHasExceededSize(true);
      setError(name, {
        type: "manual",
        message: `File exceeds maximum size of ${maxSize}MB`,
      });
      return;
    }

    setHasExceededSize(false);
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
    setHasSelected(null);
    setValue(name, null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    hideDialog();
  };

  const FileUploadStatus = () => {
    if (hasExceededSize) {
      return (
        <span className="file-status-error">File exceeds {maxSize}MB</span>
      );
    }
    return <></>;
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
        <>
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
            className={`file-upload-container ${errors[name] && "hasErrors"}`}
          >
            <div className="file-upload-content">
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
                  <div className="selected-file">
                    <div className="file-content">
                      <div className="file-content-desc">
                        <div className="file-icon">
                          <FileIcon />
                        </div>
                        <div className="file-title">
                          <span className="filename">{hasSelected?.name}</span>
                          <span className="filesize">
                            {formatBytes(hasSelected?.size).size}{" "}
                            {formatBytes(hasSelected?.size).unit}
                          </span>
                        </div>
                      </div>
                      <div className="file-cta">
                        <FileUploadStatus />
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
                </div>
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
          {hasExceededSize && (
            <div className="file-error">File exceeds {maxSize}MB</div>
          )}
          {errors[name] && (
            <div className="file-error">{String(errors[name]?.message)}</div>
          )}
        </>
      )}
    />
  );
};

export default MNFormFileInput;
