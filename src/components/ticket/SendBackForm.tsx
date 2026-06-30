"use client";

import { useId, useState } from "react";
import { Button } from "@/design-system/components/ui/Button";
import { Modal } from "@/design-system/components/ui/Modal";

export interface SendBackFormData {
  reason: string;
}

export interface SendBackFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: SendBackFormData) => void;
}

export function SendBackForm({ open, onClose, onSubmit }: SendBackFormProps) {
  const reasonId = useId();
  const [reason, setReason] = useState("");

  const canSubmit = reason.trim() !== "";

  const handleClose = () => {
    setReason("");
    onClose();
  };

  const handleSubmit = () => {
    if (!canSubmit) {
      return;
    }

    onSubmit({ reason: reason.trim() });
    setReason("");
  };

  return (
    <Modal open={open} onClose={handleClose} labelledBy="send-back-form-title">
      <div className="flex flex-col gap-5">
        <h2
          id="send-back-form-title"
          className="font-display text-xl font-semibold leading-7 text-text-heading"
        >
          Send back
        </h2>

        <div className="flex flex-col gap-2">
          <label htmlFor={reasonId} className="flex items-start gap-1">
            <span className="text-[13px] font-medium leading-4 text-text-secondary">
              Lý do
            </span>
            <span className="text-[13px] font-medium leading-4 text-text-danger">
              *
            </span>
          </label>
          <textarea
            id={reasonId}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Nhập lý do send back"
            rows={4}
            className="w-full resize-none rounded border border-border-default bg-background-card px-3 py-2.5 text-[15px] leading-6 text-text-primary outline-none placeholder:text-text-secondary focus:border-text-info focus:ring-1 focus:ring-text-info"
          />
        </div>

        <footer className="flex justify-end gap-3">
          <Button variant="subdued" onClick={handleClose}>
            Hủy
          </Button>
          <Button onClick={handleSubmit} disabled={!canSubmit}>
            Send back
          </Button>
        </footer>
      </div>
    </Modal>
  );
}
