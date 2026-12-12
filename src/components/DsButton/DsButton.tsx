import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode, AnchorHTMLAttributes } from "react";
import "./DsButton.css";

export type DsButtonVariant = "primary" | "secondary" | "tertiary";
export type DsButtonSize = "fullWidth" | "small";
export type DsLinkVariant = "subtle" | "legal";
export type DsLinkSize = "medium" | "small";

export interface DsButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  variant?: DsButtonVariant;
  size?: DsButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  leftIconAbsolute?: boolean;
  children: ReactNode;
}

export interface DsLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  variant?: DsLinkVariant;
  size?: DsLinkSize;
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
}

function LoadingDots() {
  return (
    <span className="ds-button__dots" aria-hidden="true">
      <span className="ds-button__dot" />
      <span className="ds-button__dot" />
      <span className="ds-button__dot" />
    </span>
  );
}

export const DsButton = forwardRef<HTMLButtonElement, DsButtonProps>(function DsButton(
  {
    variant = "primary",
    size = "fullWidth",
    loading = false,
    disabled = false,
    leftIcon,
    leftIconAbsolute = false,
    children,
    className,
    onClick,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    loading && "ds-button--loading",
    leftIconAbsolute && "ds-button--icon-absolute",
    className,
  ].filter(Boolean).join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-dsbutton"
      disabled={disabled || loading}
      onClick={loading ? undefined : onClick}
      {...rest}
    >
      {leftIcon && (
        <span className={`ds-button__left-icon${leftIconAbsolute ? " ds-button__left-icon--absolute" : ""}`}>
          {leftIcon}
        </span>
      )}
      <span className={`ds-button__label${loading ? " ds-button__label--hidden" : ""}`}>{children}</span>
      {loading && <LoadingDots />}
    </button>
  );
});

export const DsLink = forwardRef<HTMLAnchorElement, DsLinkProps>(function DsLink(
  {
    variant = "subtle",
    size = "medium",
    children,
    icon,
    className,
    onClick,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-link",
    `ds-link--${variant}`,
    `ds-link--${size}`,
    className,
  ].filter(Boolean).join(" ");

  return (
    <a
      ref={ref}
      className={classes}
      data-testid="ds-link"
      role="button"
      tabIndex={0}
      onClick={(e) => { e.preventDefault(); onClick?.(); }}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick?.(); } }}
      {...rest}
    >
      <span>{children}</span>
      {icon && <span className="ds-link__icon">{icon}</span>}
    </a>
  );
});
