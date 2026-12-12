import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
}

export interface MapChipProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  selected?: boolean;
  isFavorite?: boolean;
  onFavoriteClick?: () => void;
  onClick?: () => void;
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "var(--color-chip-accent)" : "none"} stroke={filled ? "var(--color-chip-accent)" : "var(--color-text)"} strokeWidth="2" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export const Chip = forwardRef<HTMLDivElement, ChipProps>(function Chip(
  { children, selected = false, onClick, className, ...rest },
  ref,
) {
  const classes = [
    "ds-chip",
    selected && "ds-chip--selected",
    className,
  ].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-chip"
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick?.(); } }}
      {...rest}
    >
      {children}
    </div>
  );
});

export const MapChip = forwardRef<HTMLDivElement, MapChipProps>(function MapChip(
  { children, selected = false, isFavorite = false, onFavoriteClick, onClick, className, ...rest },
  ref,
) {
  const classes = [
    "ds-map-chip",
    selected && "ds-map-chip--selected",
    className,
  ].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-map-chip"
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick?.(); } }}
      {...rest}
    >
      <span className="ds-map-chip__text">{children}</span>
      {isFavorite && (
        <button
          type="button"
          className="ds-map-chip__heart"
          onClick={(e) => { e.stopPropagation(); onFavoriteClick?.(); }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <HeartIcon filled={isFavorite} />
        </button>
      )}
    </div>
  );
});
