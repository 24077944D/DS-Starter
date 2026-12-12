import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Icon } from "../Icon/Icon";
import { Button } from "../Button/Button";
import "./Card.css";

export type CardVariant = "default" | "sleep" | "discount" | "map" | "reservation" | "reservation-confirmation";

export interface PriceBreakdownItem {
  label: string;
  value: number;
  isDiscount?: boolean;
}

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: CardVariant;
  image?: string;
  title?: string;
  subtitle?: string;
  dates?: string;
  price?: number;
  priceUnit?: string;
  rating?: number;
  reviewCount?: number;
  originalPrice?: number;
  totalPrice?: number;
  badge?: string;
  isFavorite?: boolean;
  onFavoriteClick?: () => void;
  onCloseClick?: () => void;
  onCardClick?: () => void;
  // Reservation variant props
  pricePerNight?: number;
  discountedPrice?: number;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  priceBreakdown?: PriceBreakdownItem[];
  onReserveClick?: () => void;
  // Reservation confirmation props
  thumbnail?: string;
  propertyType?: string;
  isSuperhost?: boolean;
  currency?: string;
}

function HeartIcon({ filled, onClick }: { filled: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      className="ds-card__heart"
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      aria-label={filled ? "Remove from favorites" : "Add to favorites"}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill={filled ? "var(--color-primary)" : "none"} stroke="var(--color-shade-01)" strokeWidth="2" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </button>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ display: 'block', flexShrink: 0 }} aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function CarouselDots({ activeIndex = 0 }: { activeIndex?: number }) {
  return (
    <div className="ds-card__carousel" aria-hidden="true">
      <svg viewBox="0 0 49 6" width="49" height="6" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={3 + i * 11.5}
            cy="3"
            r="3"
            fill={i === activeIndex ? "var(--color-shade-01)" : "none"}
            stroke="var(--color-shade-01)"
            strokeOpacity={i === activeIndex ? 1 : 0.6}
          />
        ))}
      </svg>
    </div>
  );
}

function DotSeparator() {
  return (
    <span className="ds-card__dot-separator" aria-hidden="true" />
  );
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = "default",
    image,
    title,
    subtitle,
    dates,
    price,
    priceUnit = "night",
    rating,
    reviewCount,
    originalPrice,
    totalPrice,
    badge,
    isFavorite = false,
    onFavoriteClick,
    onCloseClick,
    onCardClick,
    pricePerNight,
    discountedPrice,
    checkIn,
    checkOut,
    guests,
    priceBreakdown,
    onReserveClick,
    thumbnail,
    propertyType,
    isSuperhost,
    currency = "USD",
    className,
    ...rest
  },
  ref,
) {
  const isDefault = variant === "default";
  const isSleep = variant === "sleep";
  const isDiscount = variant === "discount";
  const isMap = variant === "map";
  const isReservation = variant === "reservation";
  const isConfirmation = variant === "reservation-confirmation";

  const handleClick = () => {
    if (!isMap && !isReservation && !isConfirmation) onCardClick?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onCardClick?.();
    }
  };

  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    className,
  ].filter(Boolean).join(" ");

  // ── Reservation variant ──
  if (isReservation) {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__reservation-header">
          <div className="ds-card__reservation-price">
            {discountedPrice !== undefined && (
              <span className="ds-card__original-price">${pricePerNight}</span>
            )}
            <span className="ds-card__reservation-current-price">
              ${discountedPrice ?? pricePerNight}
            </span>
            <span className="ds-card__reservation-unit">night</span>
          </div>
          <div className="ds-card__reservation-rating-row">
            <div className="ds-card__rating ds-card__rating--aligned">
              <StarIcon />
              <span>{rating}</span>
            </div>
            <DotSeparator />
            <span className="ds-card__reviews">{reviewCount} reviews</span>
          </div>
        </div>

        <div className="ds-card__selector-wrapper">
          <div className="ds-card__selector-top">
            <div className="ds-card__selector-left">
              <p className="ds-card__selector-label">CHECK-IN</p>
              <p className="ds-card__selector-value">{checkIn}</p>
            </div>
            <div className="ds-card__selector-divider-v" aria-hidden="true" />
            <div className="ds-card__selector-right">
              <p className="ds-card__selector-label">CHECKOUT</p>
              <p className="ds-card__selector-value">{checkOut}</p>
            </div>
          </div>
          <div className="ds-card__selector-divider-h" aria-hidden="true" />
          <div className="ds-card__selector-bottom">
            <p className="ds-card__selector-label">GUESTS</p>
            <p className="ds-card__selector-value">{guests} guest{guests !== 1 ? "s" : ""}</p>
          </div>
        </div>

        <div className="ds-card__reserve-wrapper">
          <Button variant="primary" size="l" onClick={onReserveClick}>
            Reserve
          </Button>
        </div>

        <p className="ds-card__notice">You won't be charged yet</p>

        <div className="ds-card__breakdown">
          {priceBreakdown?.map((item) => (
            <div key={item.label} className="ds-card__breakdown-row">
              <span className={`ds-card__breakdown-label${item.label.toLowerCase().includes("discount") || item.label.toLowerCase().includes("fee") ? " ds-card__breakdown-label--underlined" : ""}`}>
                {item.label}
              </span>
              <span className={item.isDiscount ? "ds-card__breakdown-value ds-card__breakdown-value--discount" : "ds-card__breakdown-value"}>
                {item.isDiscount ? "-" : ""}${Math.abs(item.value).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="ds-card__divider" />

        <div className="ds-card__total-row">
          <span className="ds-card__total-label">Total before taxes</span>
          <span className="ds-card__total-value">${totalPrice?.toLocaleString()}</span>
        </div>
      </div>
    );
  }

  // ── Reservation Confirmation variant ──
  if (isConfirmation) {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__confirmation-header">
          <div className="ds-card__confirmation-thumbnail" />
          <div className="ds-card__confirmation-info">
            <p className="ds-card__confirmation-property-type">{propertyType}</p>
            <p className="ds-card__confirmation-title">{title}</p>
          </div>
        </div>

        <div className="ds-card__confirmation-meta">
          <div className="ds-card__rating-row">
            <div className="ds-card__rating">
              <StarIcon />
              <span>{rating}</span>
            </div>
            {reviewCount !== undefined && <span className="ds-card__reviews">({reviewCount} reviews)</span>}
            {isSuperhost && (
              <>
                <DotSeparator />
                <div className="ds-card__superhost-badge">
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="var(--color-text)" aria-hidden="true">
                    <circle cx="8" cy="5" r="3.5" fill="none" stroke="var(--color-text)" strokeWidth="1.2" />
                    <path d="M5.5 8.5L4 14l4-2 4 2-1.5-5.5" fill="none" stroke="var(--color-text)" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                  <span>Superhost</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="ds-card__divider" />

        <div className="ds-card__aircover">
          <p>Your booking is protected by </p>
          <svg width="67" height="14" viewBox="0 0 67 14" fill="none" aria-label="AirCover">
            <g clipPath="url(#clip0_aircover)">
              <path d="M25.9045 13.9978C25.2363 14.0042 24.5737 13.8775 23.9562 13.6254C23.3726 13.385 22.8454 13.0286 22.4074 12.5785C21.9644 12.119 21.6169 11.5783 21.3847 10.9869C21.1346 10.3516 21.0095 9.67514 21.0159 8.99368C21.0094 8.29999 21.1374 7.61148 21.3933 6.96535C21.6342 6.3581 21.991 5.80213 22.4443 5.32764C22.8981 4.85358 23.4463 4.47711 24.0544 4.22182C24.6625 3.96652 25.3175 3.8379 25.9783 3.844C26.6445 3.83718 27.3046 3.97077 27.9143 4.23584C28.4919 4.48747 29.0051 4.86341 29.4164 5.33613C29.8316 5.81337 30.1264 6.3808 30.2769 6.99204L27.8184 7.46515C27.6536 7.0787 27.3861 6.74339 27.044 6.49466C26.719 6.25956 26.3259 6.13407 25.923 6.13679C25.5029 6.12977 25.0918 6.25748 24.7515 6.50072C24.4011 6.76281 24.1268 7.11134 23.9562 7.51125C23.7543 7.96691 23.6537 8.46 23.6612 8.95728C23.6516 9.44515 23.7489 9.9293 23.9464 10.3767C24.1196 10.7661 24.3971 11.1017 24.7491 11.3472C25.093 11.5842 25.5035 11.7093 25.923 11.705C26.3478 11.7118 26.765 11.5935 27.1215 11.3653C27.4836 11.1279 27.7609 10.7842 27.9143 10.3827L30.3728 10.8558C30.223 11.4797 29.9151 12.0557 29.4779 12.5299C29.0405 13.0039 28.5024 13.3768 27.902 13.6217C27.2686 13.8784 26.5892 14.0063 25.9045 13.9978Z" fill="var(--color-text)" />
              <path d="M35.8428 13.9978C35.1468 14.0048 34.4565 13.8748 33.8129 13.6157C33.2036 13.3709 32.6511 13.0083 32.1888 12.5497C31.7265 12.0911 31.3638 11.5459 31.1225 10.9469C30.8632 10.3019 30.7342 9.61386 30.7426 8.92094C30.7349 8.23216 30.8679 7.5488 31.1337 6.91081C31.3859 6.30998 31.7553 5.76281 32.2213 5.29979C32.6881 4.83794 33.2455 4.47279 33.8601 4.22619C34.513 3.96649 35.2124 3.83658 35.9173 3.84406C36.6121 3.83762 37.3011 3.96756 37.9435 4.22619C38.5519 4.47281 39.1035 4.83604 39.5658 5.29442C40.0281 5.75281 40.3917 6.29706 40.6351 6.89504C40.8946 7.53497 41.024 8.21812 41.0163 8.90638C41.0233 9.59825 40.8904 10.2847 40.6252 10.9262C40.3744 11.5306 40.0045 12.0809 39.5364 12.5457C39.0695 13.0076 38.5121 13.3727 37.8976 13.6194C37.2451 13.8773 36.5466 14.006 35.8428 13.9978ZM35.8801 11.7051C36.3301 11.7111 36.7714 11.5843 37.1464 11.3411C37.5254 11.0918 37.8306 10.7496 38.0316 10.3488C38.2548 9.90491 38.3664 9.41539 38.3569 8.92094C38.3662 8.42649 38.2547 7.93701 38.0316 7.4931C37.8306 7.09226 37.5254 6.75006 37.1464 6.50078C36.7688 6.26318 36.3292 6.13684 35.8801 6.13684C35.4309 6.13684 34.9913 6.26318 34.6137 6.50078C34.2352 6.75022 33.9304 7.09241 33.7297 7.4931C33.5063 7.93692 33.3944 8.42639 33.4032 8.92094C33.3942 9.41549 33.5062 9.90499 33.7297 10.3488C33.9304 10.7495 34.2352 11.0917 34.6137 11.3411C34.9887 11.5843 35.4301 11.7111 35.8801 11.7051Z" fill="var(--color-text)" />
              <path d="M44.3103 13.6996L40.6484 4.08594H43.478L45.6604 11.0048L47.8798 4.08594H50.617L46.9538 13.6996H44.3103Z" fill="var(--color-text)" />
              <path d="M55.2581 13.9979C54.5688 14.0052 53.8848 13.8786 53.2456 13.6255C52.6476 13.3862 52.1074 13.0267 51.6596 12.5701C51.207 12.1035 50.854 11.5529 50.6212 10.9506C50.3686 10.2967 50.2428 9.60212 50.2503 8.90283C50.2444 8.21866 50.3702 7.53955 50.6212 6.90121C50.8544 6.30395 51.2042 5.75712 51.6509 5.29142C52.0879 4.83713 52.6145 4.47476 53.1986 4.22631C53.8077 3.96832 54.465 3.83816 55.1283 3.84418C55.7988 3.83549 56.4643 3.95925 57.0852 4.20811C57.6593 4.44235 58.1748 4.79625 58.5958 5.24532C59.0255 5.71037 59.3567 6.25471 59.5699 6.84662C59.8059 7.51334 59.9217 8.2153 59.9123 8.92103V9.55791H52.8846C52.9959 10.2777 53.2617 10.8398 53.682 11.2442C53.8923 11.4456 54.142 11.6032 54.4161 11.7075C54.6901 11.8117 54.9829 11.8604 55.2766 11.8507C55.7025 11.8555 56.122 11.7487 56.4918 11.5414C56.8652 11.3258 57.1749 11.0185 57.3905 10.6497L59.7083 11.3776C59.4916 11.9155 59.1485 12.3955 58.707 12.7787C58.2509 13.1736 57.7223 13.4795 57.1494 13.6801C56.5428 13.8938 55.9026 14.0014 55.2581 13.9979ZM55.1345 5.80941C54.8702 5.80285 54.6072 5.84771 54.3606 5.94141C54.1141 6.0351 53.8889 6.17577 53.698 6.35531C53.3082 6.71924 53.0515 7.21662 52.9279 7.84743H57.2483C57.1494 7.21662 56.9117 6.71924 56.5351 6.35531C56.3504 6.17562 56.1305 6.03459 55.8887 5.94075C55.6469 5.84692 55.3882 5.80223 55.1283 5.80941H55.1345Z" fill="var(--color-text)" />
              <path d="M66.5376 4.04513C66.4778 4.03237 66.418 4.01707 66.3531 4.00686C66.179 3.97624 66.0074 3.96094 65.8333 3.96094C65.2642 3.96094 64.7705 4.09871 64.3521 4.36916C63.9311 4.64216 63.5984 5.03252 63.3516 5.5428L63.258 4.0885H60.8672V13.6945H63.4607V8.98207C63.4607 8.19369 63.653 7.58391 64.035 7.15272C64.417 6.72154 64.968 6.50722 65.6852 6.50722C65.8333 6.50722 65.9789 6.51743 66.1192 6.53529C66.2595 6.55315 66.3999 6.58631 66.535 6.63479V4.04513H66.5376Z" fill="var(--color-text)" />
              <path d="M4.51015 13.998C3.89447 14.004 3.28539 13.8733 2.72849 13.6159C2.18308 13.3606 1.69675 12.9985 1.29944 12.552C0.882929 12.0836 0.558641 11.5435 0.343036 10.9591C0.109209 10.3233 -0.00685578 9.65154 0.000312894 8.97565C-0.00662831 8.28708 0.112814 7.6029 0.352934 6.9558C0.577224 6.35772 0.912853 5.80569 1.34275 5.32778C1.7551 4.86686 2.26071 4.49505 2.82747 4.23597C3.40089 3.9745 4.02623 3.84069 4.65862 3.84413C5.2648 3.8355 5.86386 3.97297 6.40317 4.24446C6.92005 4.50889 7.36051 4.89694 7.68374 5.37267L7.75798 4.11709H10.1521V13.7251H7.75798L7.68374 12.3239C7.35467 12.8394 6.89408 13.2617 6.34749 13.5492C5.78383 13.8492 5.15153 14.0037 4.51015 13.998ZM5.1226 11.7052C5.57105 11.7113 6.01091 11.5844 6.38461 11.3413C6.7618 11.0918 7.06558 10.7496 7.26555 10.3489C7.48835 9.90513 7.59991 9.41562 7.59095 8.92106C7.59976 8.42652 7.48821 7.93704 7.26555 7.49321C7.06558 7.09251 6.7618 6.75033 6.38461 6.50088C6.01091 6.25774 5.57105 6.13089 5.1226 6.13694C4.67415 6.13089 4.23429 6.25774 3.86059 6.50088C3.48294 6.75016 3.17873 7.09237 2.97842 7.49321C2.75613 7.93713 2.645 8.42661 2.65425 8.92106C2.64486 9.41552 2.756 9.90504 2.97842 10.3489C3.17873 10.7498 3.48294 11.092 3.86059 11.3413C4.23429 11.5844 4.67415 11.7113 5.1226 11.7052Z" fill="var(--color-primary)" />
              <path d="M14.1448 1.45388C14.1503 1.71808 14.0822 1.97879 13.9476 2.2082C13.8178 2.42616 13.6302 2.60604 13.4045 2.72893C13.1724 2.8542 12.9114 2.91992 12.6461 2.91992C12.3808 2.91992 12.1198 2.8542 11.8877 2.72893C11.662 2.60604 11.4744 2.42616 11.3447 2.2082C11.2116 1.98045 11.1439 1.722 11.1487 1.45996C11.1439 1.19793 11.2116 0.939471 11.3447 0.711723C11.4741 0.493876 11.6618 0.314332 11.8877 0.192213C12.1196 0.0661672 12.3806 0 12.6461 0C12.9116 0 13.1727 0.0661672 13.4045 0.192213C13.6304 0.314332 13.8181 0.493876 13.9476 0.711723C14.08 0.937567 14.1481 1.19379 14.1448 1.45388ZM11.3359 13.6995V4.06359H13.9576V13.6995H11.3359Z" fill="var(--color-primary)" />
              <path d="M20.8267 4.04514C20.767 4.03238 20.7072 4.01707 20.6422 4.00687C20.4681 3.97625 20.2965 3.96094 20.1224 3.96094C19.5533 3.96094 19.0595 4.09872 18.6411 4.36916C18.2201 4.64216 17.8875 5.03252 17.6406 5.5428L17.5471 4.08851H15.1562V13.6945H17.7498V8.98208C17.7498 8.1937 17.9422 7.58391 18.3242 7.15273C18.7062 6.72154 19.2571 6.50723 19.9743 6.50723C20.1224 6.50723 20.268 6.51743 20.4083 6.53529C20.5487 6.55315 20.689 6.58632 20.8241 6.6348V4.04514H20.8267Z" fill="var(--color-primary)" />
            </g>
            <defs>
              <clipPath id="clip0_aircover">
                <rect width="67" height="14" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </div>

        <div className="ds-card__divider" />

        <h3 className="ds-card__price-details-title">Price details</h3>

        <div className="ds-card__breakdown">
          {priceBreakdown?.map((item) => (
            <div key={item.label} className="ds-card__breakdown-row">
              <span className="ds-card__breakdown-label ds-card__breakdown-label--underlined">
                {item.label}
              </span>
              <span className={item.isDiscount ? "ds-card__breakdown-value ds-card__breakdown-value--discount" : "ds-card__breakdown-value"}>
                {item.isDiscount ? "-" : ""}${Math.abs(item.value).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="ds-card__divider" />

        <div className="ds-card__total-row">
          <span className="ds-card__total-label">Total ({currency})</span>
          <span className="ds-card__total-value">${totalPrice?.toLocaleString()}</span>
        </div>
      </div>
    );
  }

  // ── Listing variants (default, sleep, discount, map) ──
  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-card"
      role={onCardClick ? "button" : undefined}
      tabIndex={onCardClick ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {/* Image area — skip for Sleep variant */}
      {!isSleep && (
        <div className="ds-card__image-wrapper">
          <div className="ds-card__image" style={image ? { backgroundImage: `url(${image})` } : undefined} />
          {badge && isDiscount && (
            <span className="ds-card__badge">{badge}</span>
          )}
          <HeartIcon filled={isFavorite} onClick={onFavoriteClick} />
          {isMap && onCloseClick && (
            <button
              type="button"
              className="ds-card__close"
              onClick={(e) => { e.stopPropagation(); onCloseClick(); }}
              aria-label="Close"
            >
              <Icon name="close" size="md" />
            </button>
          )}
          {(isDefault || isDiscount || isMap) && <CarouselDots />}
        </div>
      )}

      {/* Info area */}
      {(isDefault || isDiscount) && (
        <div className="ds-card__info">
          <div className="ds-card__title-row">
            <p className="ds-card__title">{title}</p>
            {rating !== undefined && (
              <div className="ds-card__rating ds-card__rating--top">
                <StarIcon />
                <span>{rating}</span>
                {isDiscount && reviewCount !== undefined && <span className="ds-card__reviews">({reviewCount})</span>}
              </div>
            )}
          </div>
          <div className="ds-card__text">
            <p className="ds-card__subtitle">{subtitle}</p>
            {isDiscount && <p className="ds-card__dates">1 queen bed</p>}
            <p className="ds-card__dates">{dates}</p>
          </div>
          <div className="ds-card__price-row">
            {isDiscount && originalPrice !== undefined && (
              <span className="ds-card__original-price">${originalPrice}</span>
            )}
            {price !== undefined && (
              <span className="ds-card__price">
                <strong>${price}</strong> {priceUnit}
              </span>
            )}
            {isDiscount && totalPrice !== undefined && (
              <>
                <DotSeparator />
                <span className="ds-card__total">${totalPrice} total</span>
              </>
            )}
          </div>
        </div>
      )}

      {isSleep && (
        <div className="ds-card__info ds-card__info--sleep">
          <div className="ds-card__sleep-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 4v16" />
              <path d="M2 8h18a2 2 0 0 1 2 2v10" />
              <path d="M2 17h20" />
              <path d="M6 8v9" />
            </svg>
          </div>
          <p className="ds-card__title">{title}</p>
          <p className="ds-card__subtitle">{subtitle}</p>
        </div>
      )}

      {isMap && (
        <div className="ds-card__info ds-card__info--map">
          <div className="ds-card__map-row">
            <div className="ds-card__text">
              <p className="ds-card__title">{title}</p>
              <div className="ds-card__price-row">
                {price !== undefined && (
                  <span className="ds-card__price">
                    <strong>${price}</strong> {priceUnit}
                  </span>
                )}
                {dates && (
                  <>
                    <DotSeparator />
                    <span className="ds-card__dates">{dates}</span>
                  </>
                )}
              </div>
            </div>
            {rating !== undefined && (
              <div className="ds-card__rating">
                <StarIcon />
                <span>{rating}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});
