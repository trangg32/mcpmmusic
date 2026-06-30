"use client";

import { useState } from "react";
import { Button } from "@/design-system/components/ui/Button";
import { FileDropzone } from "@/design-system/components/ui/FileDropzone";
import { Modal } from "@/design-system/components/ui/Modal";
import {
  UNSIGNED_CONTRACT_FILE_ACCEPT,
  UNSIGNED_CONTRACT_FILE_MAX_BYTES,
} from "@/design-system/constants/contract";

export interface UploadScanFormData {
  contractId: string;
  scanFile: File;
}

export interface UploadScanFormProps {
  open: boolean;
  contractId: string | null;
  onClose: () => void;
  onSubmit: (data: UploadScanFormData) => void;
}

export function UploadScanForm({
  open,
  contractId,
  onClose,
  onSubmit,
}: UploadScanFormProps) {
  const [scanFile, setScanFile] = useState<File | null>(null);

  const canSubmit = contractId !== null && scanFile !== null;

  const handleClose = () => {
    setScanFile(null);
    onClose();
  };

  const handleSubmit = () => {
    if (!canSubmit || contractId === null || scanFile === null) {
      return;
    }

    onSubmit({ contractId, scanFile });
    setScanFile(null);
  };

  return (
    <Modal open={open} onClose={handleClose} labelledBy="upload-scan-form-title">
      <div className="flex flex-col gap-5">
        <h2
          id="upload-scan-form-title"
          className="font-display text-xl font-semibold leading-7 text-text-heading"
        >
          Upload bản scan
        </h2>

        <FileDropzone
          label="Upload bản scan"
          required
          accept={UNSIGNED_CONTRACT_FILE_ACCEPT}
          maxBytes={UNSIGNED_CONTRACT_FILE_MAX_BYTES}
          value={scanFile}
          onChange={setScanFile}
        />

        <footer className="flex justify-end gap-3">
          <Button variant="subdued" onClick={handleClose}>
            Hủy
          </Button>
          <Button onClick={handleSubmit} disabled={!canSubmit}>
            Upload
          </Button>
        </footer>
      </div>
    </Modal>
  );
}
