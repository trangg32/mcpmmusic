"use client";

import { useState } from "react";
import { Button } from "@/design-system/components/ui/Button";
import { FileDropzone } from "@/design-system/components/ui/FileDropzone";
import { FormSelect } from "@/design-system/components/ui/FormSelect";
import { Modal } from "@/design-system/components/ui/Modal";
import { SegmentedControl } from "@/design-system/components/ui/SegmentedControl";
import { TextInput } from "@/design-system/components/ui/TextInput";
import {
  CONTRACT_CLASSIFICATION_OPTIONS,
  CONTRACT_TEMPLATE_OPTIONS,
  CONTRACT_TYPE_OPTIONS,
  UNSIGNED_CONTRACT_FILE_ACCEPT,
  UNSIGNED_CONTRACT_FILE_MAX_BYTES,
  type ContractClassification,
  type ContractCreationMode,
  type ContractTemplate,
  type ContractType,
} from "@/design-system/constants/contract";

const CREATION_MODE_OPTIONS = [
  { value: "manual" as const, label: "Tạo thủ công" },
  { value: "template" as const, label: "Tạo từ biểu mẫu" },
] as const;

export interface CreateContractFormData {
  creationMode: ContractCreationMode;
  classification: ContractClassification;
  contractType?: ContractType;
  template?: ContractTemplate;
  contractName: string;
  contractCode: string;
  unsignedFile?: File | null;
}

export interface CreateContractFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateContractFormData) => void;
}

export function CreateContractForm({
  open,
  onClose,
  onSubmit,
}: CreateContractFormProps) {
  const [creationMode, setCreationMode] =
    useState<ContractCreationMode>("manual");
  const [classification, setClassification] = useState<ContractClassification>(
    CONTRACT_CLASSIFICATION_OPTIONS[0].value,
  );
  const [contractType, setContractType] = useState<ContractType>(
    CONTRACT_TYPE_OPTIONS[0].value,
  );
  const [template, setTemplate] = useState<ContractTemplate>(
    CONTRACT_TEMPLATE_OPTIONS[0].value,
  );
  const [contractName, setContractName] = useState("");
  const [contractCode, setContractCode] = useState("");
  const [unsignedFile, setUnsignedFile] = useState<File | null>(null);

  const canSubmit =
    contractName.trim() !== "" &&
    contractCode.trim() !== "" &&
    (creationMode === "template" || unsignedFile !== null);

  const handleSubmit = () => {
    if (!canSubmit) {
      return;
    }

    onSubmit({
      creationMode,
      classification,
      contractType: creationMode === "manual" ? contractType : undefined,
      template: creationMode === "template" ? template : undefined,
      contractName: contractName.trim(),
      contractCode: contractCode.trim(),
      unsignedFile: creationMode === "manual" ? unsignedFile : undefined,
    });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="create-contract-form-title">
      <div className="flex flex-col gap-5">
        <h2
          id="create-contract-form-title"
          className="font-display text-xl font-semibold leading-7 text-text-heading"
        >
          Tạo hồ sơ
        </h2>

        <SegmentedControl
          value={creationMode}
          onChange={setCreationMode}
          options={CREATION_MODE_OPTIONS}
        />

        <div className="flex flex-col gap-4">
          <FormSelect
            label="Phân loại"
            required
            value={classification}
            onChange={setClassification}
            options={CONTRACT_CLASSIFICATION_OPTIONS}
          />

          {creationMode === "manual" ? (
            <FormSelect
              label="Loại hợp đồng"
              required
              value={contractType}
              onChange={setContractType}
              options={CONTRACT_TYPE_OPTIONS}
            />
          ) : (
            <FormSelect
              label="Biểu mẫu"
              required
              value={template}
              onChange={setTemplate}
              options={CONTRACT_TEMPLATE_OPTIONS}
            />
          )}

          <TextInput
            label="Tên hợp đồng"
            required
            value={contractName}
            onChange={(event) => setContractName(event.target.value)}
            placeholder="Nhập tên hợp đồng"
          />

          <TextInput
            label="Mã hợp đồng"
            required
            value={contractCode}
            onChange={(event) => setContractCode(event.target.value)}
            placeholder="Nhập mã hợp đồng"
          />

          {creationMode === "manual" ? (
            <FileDropzone
              label="Upload file hợp đồng chưa ký"
              required
              accept={UNSIGNED_CONTRACT_FILE_ACCEPT}
              maxBytes={UNSIGNED_CONTRACT_FILE_MAX_BYTES}
              value={unsignedFile}
              onChange={setUnsignedFile}
            />
          ) : null}
        </div>

        <footer className="flex justify-end gap-3">
          <Button variant="subdued" onClick={onClose}>
            Hủy
          </Button>
          <Button onClick={handleSubmit} disabled={!canSubmit}>
            Tạo hồ sơ
          </Button>
        </footer>
      </div>
    </Modal>
  );
}
