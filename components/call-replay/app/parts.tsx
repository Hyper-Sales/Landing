"use client";

// The Hyper app's small shared components the call window uses, copied from
// src/components: ToggleHidden.tsx, ActionButton.tsx (the base button only),
// Status.tsx (without its tooltip) and Loading/DataLoadingPlaceholder.tsx.

import "@fortawesome/fontawesome-svg-core/styles.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

import { cn } from "@/lib/utils";

import actionStyles from "./ActionButton.module.scss";
import dataLoadingStyles from "./DataLoadingPlaceholder.module.scss";
import statusStyles from "./Status.module.scss";
import toggleStyles from "./ToggleHidden.module.scss";

// The CSS is imported above, as the app does (contexts/FontAwesome.tsx).
config.autoAddCss = false;

export type Size = "small" | "medium" | "large";

export function ToggleHidden({
  children,
  className,
  hidden,
  initialHidden = true,
  label,
  withChevron = true,
  onClick,
  ...buttonProps
}: {
  children: React.ReactNode;
  className?: string;
  hidden?: boolean;
  initialHidden?: boolean;
  label?: string | React.ReactNode;
  withChevron?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const [internalHidden, setInternalHidden] = useState(initialHidden);
  const isControlled = hidden !== undefined;
  const isHidden = isControlled ? hidden : internalHidden;

  return (
    <>
      <button
        className={cn(toggleStyles["toggle-hidden-button"], className)}
        type="button"
        aria-expanded={!isHidden}
        onClick={(e) => {
          if (!isControlled) setInternalHidden((h) => !h);
          onClick?.(e);
        }}
        {...buttonProps}
      >
        {label}
        <span
          className={cn(
            toggleStyles["toggle-icon"],
            !withChevron && toggleStyles["hidden"],
          )}
        >
          {isHidden ? (
            <FontAwesomeIcon icon={faChevronDown} />
          ) : (
            <FontAwesomeIcon icon={faChevronUp} />
          )}
        </span>
      </button>
      {!isHidden && <>{children}</>}
    </>
  );
}

export function ActionButton({
  className,
  icon,
  onClick,
  disabled = false,
  title,
}: {
  className?: string;
  icon: React.ReactNode;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  title?: string;
}) {
  return (
    <button
      title={title}
      aria-label={title}
      type="button"
      className={cn(actionStyles["action-button"], className)}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
    </button>
  );
}

export type StatusType =
  | "offline"
  | "pending"
  | "online"
  | "success"
  | "info"
  | "warning"
  | "error"
  | "unknown";

const DefaultStatusAnimated: Record<StatusType, boolean> = {
  offline: false,
  pending: true,
  online: true,
  success: false,
  info: true,
  warning: true,
  error: false,
  unknown: true,
};

export function Status({
  className = "",
  status,
  size = "small",
  animated = DefaultStatusAnimated[status],
}: {
  status: StatusType;
  size?: Size;
  animated?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        statusStyles.statusIndicator,
        statusStyles[status],
        statusStyles[size],
        className,
      )}
    >
      {animated && <span className={statusStyles.pulseRing} />}
      <span className={statusStyles.solidDot} />
    </span>
  );
}

export function DataLoadingPlaceholder({
  className,
  size = "medium",
  list = true,
}: {
  className?: string;
  size?: Size;
  list?: boolean;
}) {
  return (
    <div
      className={cn(dataLoadingStyles["data-loading-placeholder"], className)}
    >
      <span
        className={cn(
          dataLoadingStyles["loading-rect"],
          dataLoadingStyles[size],
        )}
        style={{ width: "70%" }}
      />
      {list && (
        <span
          className={cn(
            dataLoadingStyles["loading-rect"],
            dataLoadingStyles[size],
          )}
          style={{ width: "40%" }}
        />
      )}
    </div>
  );
}
