"use client";

import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/design-system/utils/cn";

const VIEWPORT_PADDING = 8;
const TRIGGER_GAP = 8;

export interface TooltipProps {
  content: string;
  children: ReactNode;
  className?: string;
}

function clampHorizontalCenter(
  centerX: number,
  tooltipHalfWidth: number,
): number {
  const minLeft = VIEWPORT_PADDING + tooltipHalfWidth;
  const maxLeft = window.innerWidth - VIEWPORT_PADDING - tooltipHalfWidth;

  if (centerX < minLeft) {
    return minLeft;
  }
  if (centerX > maxLeft) {
    return maxLeft;
  }
  return centerX;
}

export function Tooltip({ content, children, className }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) {
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipWidth = tooltipRef.current?.offsetWidth ?? 0;
    const tooltipHalfWidth = tooltipWidth > 0 ? tooltipWidth / 2 : 140;
    const centerX = triggerRect.left + triggerRect.width / 2;

    setPosition({
      top: triggerRect.top - TRIGGER_GAP,
      left: clampHorizontalCenter(centerX, tooltipHalfWidth),
    });
  }, []);

  useLayoutEffect(() => {
    if (!visible) {
      return;
    }
    updatePosition();
  }, [visible, content, updatePosition]);

  const showTooltip = () => {
    const trigger = triggerRef.current;
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      setPosition({
        top: rect.top - TRIGGER_GAP,
        left: rect.left + rect.width / 2,
      });
    }
    setVisible(true);
  };

  const hideTooltip = () => {
    setVisible(false);
  };

  return (
    <>
      <span
        ref={triggerRef}
        className={cn("inline-flex", className)}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        aria-describedby={visible ? tooltipId : undefined}
      >
        {children}
      </span>
      {visible
        ? createPortal(
            <span
              ref={tooltipRef}
              id={tooltipId}
              role="tooltip"
              style={{
                position: "fixed",
                top: position.top,
                left: position.left,
                transform: "translate(-50%, -100%)",
                zIndex: 9999,
              }}
              className="pointer-events-none w-max max-w-[280px] rounded bg-text-heading px-3 py-2 text-[13px] leading-4 text-white shadow-[0px_4px_12px_0px_rgba(15,23,41,0.15)]"
            >
              {content}
            </span>,
            document.body,
          )
        : null}
    </>
  );
}
