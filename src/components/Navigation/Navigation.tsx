import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";

export type NavigationVariant = "main" | "stays" | "expandedStays";

export interface NavigationProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  variant?: NavigationVariant;
  onSearchClick?: () => void;
  onAnywhereClick?: () => void;
  onAnyWeekClick?: () => void;
  onAddGuestsClick?: () => void;
  onLoginClick?: () => void;
  onHostClick?: () => void;
  onWhereClick?: () => void;
  onCheckInClick?: () => void;
  onCheckOutClick?: () => void;
  onWhoClick?: () => void;
  onGlobeClick?: () => void;
  className?: string;
}

function SearchIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M7 12a5 5 0 100-10 5 5 0 000 10zM11.5 11.5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="var(--color-text)" strokeWidth="1.25" />
      <ellipse cx="8" cy="8" rx="3" ry="6.5" stroke="var(--color-text)" strokeWidth="1.25" />
      <path d="M1.5 8h13" stroke="var(--color-text)" strokeWidth="1.25" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 4h12M2 8h12M2 12h12" stroke="var(--color-text)" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <circle cx="15" cy="15" r="14" fill="var(--color-neutral-07)" />
      <circle cx="15" cy="11" r="4" fill="var(--color-surface)" />
      <path d="M7 24c0-4.4 3.6-8 8-8s8 3.6 8 8" fill="var(--color-surface)" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
      <path d="M1 1l4 4 4-4" stroke="var(--color-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NotificationDot() {
  return (
    <span className="ds-nav__notification-dot" aria-hidden="true" />
  );
}

function Logo() {
  return (
    <span className="ds-nav__logo" aria-label="Airbnb">
      <img src="/images/airbnb-logo.png" alt="Airbnb" width="104" height="32" style={{ display: 'block' }} />
    </span>
  );
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  {
    variant = "main",
    onSearchClick,
    onAnywhereClick,
    onAnyWeekClick,
    onAddGuestsClick,
    onLoginClick,
    onHostClick,
    onWhereClick,
    onCheckInClick,
    onCheckOutClick,
    onWhoClick,
    onGlobeClick,
    className,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-nav",
    `ds-nav--${variant}`,
    className,
  ].filter(Boolean).join(" ");

  if (variant === "stays") {
    return (
      <nav ref={ref} className={classes} data-testid="ds-nav" {...rest}>
        <button type="button" className="ds-nav__search-item" onClick={onAnywhereClick}>
          <span className="ds-nav__item-label">Anywhere</span>
        </button>
        <div className="ds-nav__divider" aria-hidden="true" />
        <button type="button" className="ds-nav__search-item" onClick={onAnyWeekClick}>
          <span className="ds-nav__item-label">Any week</span>
        </button>
        <div className="ds-nav__divider" aria-hidden="true" />
        <button type="button" className="ds-nav__search-item ds-nav__search-item--muted" onClick={onAddGuestsClick}>
          <span className="ds-nav__item-label">Add guests</span>
        </button>
        <button type="button" className="ds-nav__search-btn" onClick={onSearchClick} aria-label="Search">
          <SearchIcon />
        </button>
      </nav>
    );
  }

  if (variant === "expandedStays") {
    return (
      <nav ref={ref} className={classes} data-testid="ds-nav" {...rest}>
        <button type="button" className="ds-nav__field" onClick={onWhereClick}>
          <span className="ds-nav__field-label">Where</span>
          <span className="ds-nav__field-value">Search destinations</span>
        </button>
        <div className="ds-nav__divider" aria-hidden="true" />
        <button type="button" className="ds-nav__field" onClick={onCheckInClick}>
          <span className="ds-nav__field-label">Check-in</span>
          <span className="ds-nav__field-value">Add dates</span>
        </button>
        <div className="ds-nav__divider" aria-hidden="true" />
        <button type="button" className="ds-nav__field" onClick={onCheckOutClick}>
          <span className="ds-nav__field-label">Check-out</span>
          <span className="ds-nav__field-value">Add dates</span>
        </button>
        <div className="ds-nav__divider" aria-hidden="true" />
        <button type="button" className="ds-nav__field" onClick={onWhoClick}>
          <span className="ds-nav__field-label">Who</span>
          <span className="ds-nav__field-value">Add guests</span>
        </button>
        <button type="button" className="ds-nav__search-btn ds-nav__search-btn--large" onClick={onSearchClick} aria-label="Search">
          <SearchIcon size={20} />
        </button>
      </nav>
    );
  }

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      <Logo />

      <div className="ds-nav__search-pill">
        <button type="button" className="ds-nav__pill-item" onClick={onAnywhereClick}>
          <span className="ds-nav__pill-label">Anywhere</span>
        </button>
        <div className="ds-nav__pill-divider" aria-hidden="true" />
        <button type="button" className="ds-nav__pill-item" onClick={onAnyWeekClick}>
          <span className="ds-nav__pill-label">Any week</span>
        </button>
        <div className="ds-nav__pill-divider" aria-hidden="true" />
        <button type="button" className="ds-nav__pill-item ds-nav__pill-item--muted" onClick={onAddGuestsClick}>
          <span className="ds-nav__pill-label">Add guests</span>
        </button>
        <button type="button" className="ds-nav__search-btn" onClick={onSearchClick} aria-label="Search">
          <SearchIcon />
        </button>
      </div>

      <div className="ds-nav__actions">
        <button type="button" className="ds-nav__host-link" onClick={onHostClick}>
          Become a Host
        </button>
        <button type="button" className="ds-nav__icon-btn" aria-label="Language" onClick={onGlobeClick}>
          <GlobeIcon />
        </button>
        <button type="button" className="ds-nav__menu-btn" onClick={onLoginClick}>
          <MenuIcon />
          <span className="ds-nav__avatar">
            <UserIcon />
            <NotificationDot />
          </span>
        </button>
      </div>
    </nav>
  );
});
