import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode, ElementType } from "react";
import "./Callout.css";

export type CalloutVariant = "propertyHighlight" | "cancelation";
export type CalloutIconName = "diamond" | "tags" | "clock";

export interface CalloutIconProps {
  name?: CalloutIconName;
}

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: CalloutVariant;
  title?: string;
  children?: ReactNode;
  iconName?: CalloutIconName;
  statusLabel?: string;
  statusColor?: string;
  thumbnail?: ReactNode;
  meta?: string;
}

function DiamondIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M9.99946 3.07812L3.97656 10.6524L16.1299 26.2217L28.0377 10.6524L21.8932 3.07812H9.99946Z" fill="var(--color-accent-subtle)" />
      <mask id="stroke0_238_3067" fill="white">
        <path d="M16.0083 30.8906L0.633215 10.2952L31.375 10.2952L16.0083 30.8906Z" />
      </mask>
      <path d="M16.0083 30.8906L0.633214 10.2952L31.375 10.2952L16.0083 30.8906Z" strokeWidth="2.38321" stroke="var(--color-accent)" mask="url(#stroke0_238_3067)" />
      <path d="M1.01562 10.6317L9.19593 1.10156H22.4738L30.9985 10.6357" strokeWidth="1.1916" stroke="var(--color-accent)" />
      <path d="M9.34375 1.28906L16.0144 30.0481L22.6713 1.28906" strokeWidth="1.1916" stroke="var(--color-accent)" />
    </svg>
  );
}

function TagsIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 33 33" fill="none" aria-hidden="true">
      <path d="M2.45535 13.5002L4.50714 4.06355C4.8637 2.42362 6.49619 1.39514 8.12935 1.78153L18.119 4.14498C19.111 4.37969 19.916 5.10214 20.2562 6.06313L23.245 14.5047C23.3048 14.6736 23.3181 14.8555 23.2835 15.0314L21.5979 23.6033C21.4406 24.4031 20.9647 25.1045 20.2795 25.5461L13.6451 29.8221C13.1896 30.1156 12.5832 29.993 12.2776 29.5455L2.90955 15.8296C2.4444 15.1486 2.28013 14.3061 2.45535 13.5002Z" fill="var(--color-surface)" stroke="var(--color-accent)" />
      <path d="M4.51562 13.2091V3.50049C4.51562 1.82224 5.89233 0.470404 7.57029 0.500987L18.2565 0.695752C19.0343 0.709929 19.7762 1.02572 20.3257 1.5765L31.8776 13.1564C32.267 13.5467 32.267 14.1786 31.8776 14.5689L18.9641 27.5137C18.5733 27.9054 17.9389 27.9054 17.5481 27.5137L5.39174 15.3279C4.8307 14.7655 4.51562 14.0035 4.51562 13.2091Z" fill="var(--color-surface)" stroke="var(--color-accent)" />
      <path d="M6.48438 13.3688V2.82031C6.48438 2.54417 6.70823 2.32031 6.98437 2.32031H18.1732C18.4411 2.32031 18.6979 2.42785 18.8859 2.61882L24.2919 8.11104L29.9918 13.9018L24.0833 19.8532L18.3834 25.587L6.78018 14.0788C6.59086 13.891 6.48438 13.6354 6.48438 13.3688Z" fill="var(--color-accent-subtle)" />
      <circle cx="9.89401" cy="6.29245" r="1.30026" stroke="var(--color-accent)" strokeWidth="1.25" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="15.25" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.5" />
      <path d="M29 16C29 18.5712 28.2376 21.0846 26.8091 23.2224C25.3806 25.3603 23.3503 27.0265 20.9749 28.0104C18.5994 28.9944 15.9856 29.2518 13.4638 28.7502C10.9421 28.2486 8.62569 27.0105 6.80761 25.1924C4.98953 23.3743 3.7514 21.0579 3.24979 18.5362C2.74818 16.0144 3.00563 13.4006 3.98957 11.0251C4.97351 8.64968 6.63975 6.61935 8.77759 5.1909C10.9154 3.76244 13.4288 3 16 3V16H29Z" fill="var(--color-accent-subtle)" />
      <path d="M15.2578 6.32031V16.3203L22.2578 23.3203" stroke="var(--color-accent)" strokeWidth="1.5" />
    </svg>
  );
}

const iconMap: Record<CalloutIconName, ElementType> = {
  diamond: DiamondIcon,
  tags: TagsIcon,
  clock: ClockIcon,
};

export const CalloutIcon = forwardRef<HTMLDivElement, CalloutIconProps>(function CalloutIcon(
  { name = "diamond" },
  ref,
) {
  const IconComponent = iconMap[name];
  return (
    <div ref={ref} className="ds-callout-icon" data-testid="ds-callout-icon">
      <IconComponent />
    </div>
  );
});

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  {
    variant = "propertyHighlight",
    title,
    children,
    iconName = "diamond",
    statusLabel,
    statusColor,
    thumbnail,
    meta,
    className,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-callout",
    `ds-callout--${variant}`,
    className,
  ].filter(Boolean).join(" ");

  if (variant === "cancelation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
        {title && <p className="ds-callout__title">{title}</p>}
        <div className="ds-callout__body">
          {thumbnail && <div className="ds-callout__thumbnail">{thumbnail}</div>}
          <div className="ds-callout__content">
            {statusLabel && (
              <p className="ds-callout__status" style={statusColor ? { color: statusColor } : undefined}>
                {statusLabel}
              </p>
            )}
            <div className="ds-callout__text">
              {children}
            </div>
            {meta && <p className="ds-callout__meta">{meta}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      <div className="ds-callout__text">
        {children}
      </div>
      <CalloutIcon name={iconName} />
    </div>
  );
});
