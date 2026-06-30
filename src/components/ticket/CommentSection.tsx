"use client";

import { useState } from "react";
import { Button } from "@/design-system/components/ui/Button";
import { Card } from "@/design-system/components/ui/Card";
import type {
  TicketComment,
  TicketCommentAttachment,
} from "@/components/ticket/types";

function PhotoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="9" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M21 15l-5-5L5 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PaperclipIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 12l7-7a3 3 0 014 4l-9 9a5 5 0 01-7-7l8-8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 4h6l4 4v12a1 1 0 01-1 1H8a1 1 0 01-1-1V5a1 1 0 011-1z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M14 4v4h4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CommentAttachment({ attachment }: { attachment: TicketCommentAttachment }) {
  if (attachment.type === "image") {
    return (
      <div
        className="h-[72px] w-[120px] rounded-md border border-border-card bg-[#f7f7fa]"
        aria-label="Ảnh đính kèm"
      />
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-md border border-border-card bg-[#f7f7fa] py-1.5 pl-2 pr-2.5">
      <DocIcon />
      <span className="text-[13px] leading-4 text-text-primary">
        {attachment.fileName}
      </span>
    </div>
  );
}

function CommentItem({
  comment,
  nested = false,
}: {
  comment: TicketComment;
  nested?: boolean;
}) {
  return (
    <div className={nested ? "pl-[42px]" : undefined}>
      <div className="flex gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#faebd6]">
          <span className="text-[13px] font-medium leading-4 text-text-primary">
            {comment.authorInitials}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold leading-6 text-text-primary">
            {comment.authorName} · {comment.timestamp}
          </p>
          <p className="text-[15px] leading-6 text-[#737882]">{comment.content}</p>
          {comment.attachments?.map((attachment, index) => (
            <div key={index} className="mt-1.5">
              <CommentAttachment attachment={attachment} />
            </div>
          ))}
          <button
            type="button"
            className="mt-1.5 text-[15px] font-medium leading-6 text-status-new-text"
          >
            Trả lời
          </button>
        </div>
      </div>
    </div>
  );
}

export interface CommentSectionProps {
  comments: TicketComment[];
}

const CURRENT_COMMENT_AUTHOR = {
  initials: "NQ",
  name: "Nguyễn Quốc Trung Admin",
} as const;

function formatCommentTimestamp(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

function createCommentId(): string {
  return `comment-${Date.now()}`;
}

export function CommentSection({ comments: initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState(initialComments);
  const [draft, setDraft] = useState("");

  const handleSubmit = () => {
    const content = draft.trim();
    if (!content) {
      return;
    }

    const newComment: TicketComment = {
      id: createCommentId(),
      authorInitials: CURRENT_COMMENT_AUTHOR.initials,
      authorName: CURRENT_COMMENT_AUTHOR.name,
      timestamp: formatCommentTimestamp(new Date()),
      content,
    };

    setComments((prev) => [...prev, newComment]);
    setDraft("");

    // API integration: POST /api/tickets/:id/comments — pending backend
    console.info("Submit comment", { content });
  };

  return (
    <Card title="Comment">
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Thêm bình luận..."
        rows={3}
        className="w-full resize-none rounded border border-border-default bg-background-card px-3 py-2.5 text-[15px] leading-6 text-text-primary outline-none placeholder:text-text-secondary focus:border-text-info focus:ring-1 focus:ring-text-info"
      />

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded bg-[rgba(110,110,110,0.1)] px-2.5 py-1.5 text-[15px] font-semibold leading-6 text-text-primary"
        >
          <PhotoIcon />
          Ảnh
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded bg-[rgba(110,110,110,0.1)] px-2.5 py-1.5 text-[15px] font-semibold leading-6 text-text-primary"
        >
          <PaperclipIcon />
          File
        </button>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSubmit} disabled={!draft.trim()}>
          Gửi
        </Button>
      </div>

      <div className="h-px bg-border-card" />

      <div className="flex flex-col gap-5">
        {comments.map((comment) => (
          <div key={comment.id} className="flex flex-col gap-3">
            <CommentItem comment={comment} />
            {comment.replies?.map((reply) => (
              <CommentItem key={reply.id} comment={reply} nested />
            ))}
          </div>
        ))}
      </div>
    </Card>
  );
}
