import "./MNMultiFileUploader.scss";
import React, { /*useEffect,*/ useRef, useState } from "react";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";
import {
  IonIcon,
  IonList,
  IonLabel,
  IonText,
  IonProgressBar,
} from "@ionic/react";
import { add, documentOutline } from "ionicons/icons";
import { useFormsStore } from "../../../stores/global/forms";
import { MNButton } from "../../MNButton/MNButton";
import { TrashIcon, UploadCloud } from "assets/index";
import { formatFileSize } from "utils/lib/common";
import { showToast } from "components/MNToastMessage/MNToastMessage";
import { isCorruptFile } from "components/forms/MNMultiFileUploader/validations";

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  file: File;
  progress: number;
  url: string;
}

export interface MNMultiFileUploaderProps {
  name: string;
  className?: string;
  rules?: RegisterOptions;
  label?: string;
  isFormComponent?: boolean;
  updateSwiperHeight?: () => void;
  useCustomLabel?: boolean;
  showRequiredMarker?: boolean;
  onUploadStart?: () => void;
  onUploadComplete?: () => void;
}

const ALLOWED_FILE_TYPES = ["image/png", "image/jpeg", "application/pdf"];
const ALLOWED_TOTAL_SIZE = 10 * 1024 * 1024;
// const ALLOWED_FILE_SIZE = 2 * 1024 * 1024; // 2MB

const MNMultiFileUploader = (props: MNMultiFileUploaderProps) => {
  const { control, clearErrors, setError } = useFormContext();

  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const formLoading = useFormsStore((state) => state.formLoading);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    name,
    className,
    rules,
    label,
    isFormComponent,
    updateSwiperHeight,
    useCustomLabel,
    showRequiredMarker,
    ...remainingProps
  } = props;

  const validateFiles = async (files: FileList | null) => {
    if (files) {
      const currentTotalSize = uploadedFiles.reduce(
        (sum, file) => sum + file.size,
        0
      );
      let newFilesSize = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        newFilesSize += file.size;
      }

      if (currentTotalSize + newFilesSize > ALLOWED_TOTAL_SIZE) {
        return "File size too large, upload a smaller file";
      }

      const invalidFiles: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!ALLOWED_FILE_TYPES.includes(file.type)) {
          return "File type not supported, upload a valid file format (e.g. PDF, PNG, JPG)";
        }

        if (await isCorruptFile(file)) {
          invalidFiles.push(file.name);
        }
      }

      if (invalidFiles.length > 0) {
        return `Invalid file${invalidFiles.length > 1 ? "s" : ""}${
          files.length > 1 ? ` (${invalidFiles.join(", ")})` : ""
        }.`;
      }
    }
    return true;
  };

  const handleFileUpload = (
    file: UploadedFile,
    onChange: (files: UploadedFile[]) => void
  ) => {
    // TODO: Temp - upload Progress should be API based. this is just a simulation
    props.onUploadStart?.();
    const intervalId = setInterval(() => {
      setUploadedFiles((prevFiles) => {
        const updatedFiles = prevFiles.map((f) =>
          f.id === file.id
            ? { ...f, progress: Math.min(f.progress + 25, 100) }
            : f
        );
        const isComplete = updatedFiles.every((f) => f.progress >= 100);
        if (isComplete) {
          clearInterval(intervalId);
          props.onUploadComplete?.();
        }
        onChange(updatedFiles);
        return updatedFiles;
      });
    }, 500);
  };

  const handleRemoveFile = (
    fileId: string,
    onChange: (files: UploadedFile[]) => void
  ) => {
    const updatedFiles = uploadedFiles.filter((file) => file.id !== fileId);
    setUploadedFiles(updatedFiles);
    onChange(updatedFiles); // Update form state to remove the file from submission
    clearErrors(name);

    // Update swiper height when file is removed
    setTimeout(() => {
      updateSwiperHeight?.();
    }, 300);

    showToast("success", {
      message: "Successfully deleted a file!",
      hideIcon: true,
    });

    // Clear file input value to allow re-upload of the same file
    if (uploadInputRef.current) {
      uploadInputRef.current.value = "";
    }
  };

  // useEffect(() => {
  //   console.log(uploadedFiles.length);
  // }, [uploadedFiles.length]);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={[]}
      rules={rules}
      render={({ field: { onChange } }) => {
        const handleInputChange = async (
          event: React.ChangeEvent<HTMLInputElement>
        ) => {
          const files = event.target.files;
          const validationError = await validateFiles(files);

          if (validationError === true) {
            if (files) {
              const newFiles = Array.from(files).map((file) => ({
                id: `${file.name}`, // Unique ID using name and timestamp
                name: file.name,
                size: file.size,
                file: file,
                progress: 0,
                url: URL.createObjectURL(file), // temporary solution before API integration to view file
              }));
              const updatedFiles = [...uploadedFiles, ...newFiles];
              setUploadedFiles(updatedFiles);
              onChange(updatedFiles); // Update react-hook-form with the new files
              setErrorMessage(null);
              clearErrors(name);

              // Update swiper height when files are added
              setTimeout(() => {
                updateSwiperHeight?.();
              }, 300);

              // Start uploading files
              newFiles.forEach((file) => handleFileUpload(file, onChange));
            }
          } else {
            setErrorMessage(validationError);

            setTimeout(() => {
              updateSwiperHeight?.();
            }, 300);
          }

          if (!uploadedFiles.length && validationError !== true) {
            setError(name, { type: "manual", message: validationError });
          }

          // Clear file input value after each upload
          if (uploadInputRef.current) {
            uploadInputRef.current.value = "";
          }
        };

        return (
          <div>
            {label && (
              <IonLabel
                className={`${
                  useCustomLabel
                    ? "mn-custom-uploader-label"
                    : "mn-uploader-label"
                }`}
              >
                {label}
                {rules?.required && showRequiredMarker && (
                  <span className="required">*</span>
                )}
              </IonLabel>
            )}
            <div className={`mn-multi-file ${className} gap-8`}>
              <input
                type="file"
                multiple
                id="file-upload"
                ref={uploadInputRef}
                hidden
                onChange={handleInputChange}
                {...remainingProps}
              />
              <div className="mn-flex column item-center gap-8">
                <UploadCloud />
                <div className="mn-flex column item-center gap-4">
                  <IonLabel className="mn-helper-text">
                    Accepted file types: <span className="bold">PDF</span>,{" "}
                    <span className="bold">PNG</span>,{" "}
                    <span className="bold">JPG</span>
                  </IonLabel>
                  <IonLabel className="mn-helper-text">
                    (max. 10mb of total files)
                  </IonLabel>
                </div>
                {/* <MNButton
                  className="mn-multi-file-upload-btn"
                  disabled={
                    (isFormComponent && formLoading) ||
                    uploadedFiles.length >= 20
                  }
                  onClick={() => {
                    if (uploadInputRef.current) {
                      uploadInputRef.current.click();
                    }
                  }}
                >
                  <IonIcon src={add} className="add-icon" size="large" />
                  Add Files
                </MNButton> */}
                <MNButton
                  className="mn-multi-file-upload-btn"
                  disabled={
                    (isFormComponent && formLoading) ||
                    uploadedFiles.length >= 20
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    setTimeout(() => {
                      if (uploadInputRef.current) {
                        uploadInputRef.current.click();
                      }
                    }, 100);
                  }}
                >
                  <IonIcon src={add} className="add-icon" size="large" />
                  Add Files
                </MNButton>
              </div>
              {errorMessage && (
                <IonText className="ion-no-margin mn-error-message">
                  <span>{errorMessage}</span>
                </IonText>
              )}
            </div>
            {uploadedFiles.length > 0 && (
              <>
                <IonLabel className="mn-uploaded-label">
                  Uploaded files:
                </IonLabel>
                <IonList className="mn-flex column gap-8">
                  {uploadedFiles.map((file) => (
                    <div className="mn-file-card" key={file.id}>
                      <div className="mn-file-icon-ctnr">
                        <IonIcon
                          className="upload-file-icon"
                          icon={documentOutline}
                        />
                      </div>
                      <div className="mn-file-name-progress">
                        <div className="mn-file-close-btn">
                          <IonLabel className="mn-file-name-label">
                            {file.name}
                            <p>{formatFileSize(file.size)}</p>
                          </IonLabel>
                          <MNButton
                            className="mn-close-btn ion-no-padding ion-no-margin"
                            color="medium"
                            fill="clear"
                            onClick={() => handleRemoveFile(file.id, onChange)}
                          >
                            <TrashIcon />
                          </MNButton>
                        </div>
                        {file.progress < 100 && (
                          <div className="mn-progress-ctnr">
                            <IonProgressBar
                              className="bar"
                              value={file.progress / 100}
                            />
                            <IonLabel className="percent">
                              {file.progress}%
                            </IonLabel>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </IonList>
              </>
            )}
          </div>
        );
      }}
    />
  );
};

export default MNMultiFileUploader;
