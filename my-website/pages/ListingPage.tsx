// ds-page-plan: docs/plans/pages/Airbnb.md 3ab9d9ca3f4112b3b2c594134d8ff833da614cdf27458858464564581d626a59
import { useState } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { Tabs } from "@/components/Tabs";
import { Text } from "@/components/Text";
import "./ListingPage.css";

export default function ListingPage() {
  const [saved, setSaved] = useState(false);
  const [checkIn, setCheckIn] = useState("2023-02-06");
  const [checkOut, setCheckOut] = useState("2023-02-11");
  const [guests, setGuests] = useState(1);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showViewAllMessage, setShowViewAllMessage] = useState(false);

  const navigateTo = (path: string) => {
    window.location.href = path;
    window.scrollTo(0, 0);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nights = calculateNights();
  const pricePerNight = 440;
  const subtotal = nights * pricePerNight;
  const discount = nights >= 5 ? 300 : 0;
  const cleaningFee = 200;
  const serviceFee = 0;
  const total = subtotal - discount + cleaningFee + serviceFee;

  const inspirationTabs = [
    { id: "insp-0", label: "Popular", content: "" },
    { id: "insp-1", label: "Arts & culture", content: "" },
    { id: "insp-2", label: "Beach", content: "" },
    { id: "insp-3", label: "Mountains", content: "" },
    { id: "insp-4", label: "Outdoors", content: "" },
    { id: "insp-5", label: "Things to do", content: "" },
    { id: "insp-6", label: "Travel tips & inspiration", content: "" },
    { id: "insp-7", label: "Airbnb-friendly apartments", content: "" },
  ];

  const inspirationDestinations = [
    { city: "Washington", subtitle: "Apartment rentals" },
    { city: "West Palm Beach", subtitle: "Cottage rentals" },
    { city: "Whitstable", subtitle: "House rentals" },
    { city: "Lyme Regis", subtitle: "House rentals" },
    { city: "Dungeness", subtitle: "House rentals" },
    { city: "St Ives", subtitle: "House rentals" },
    { city: "Oban", subtitle: "House rentals" },
    { city: "Cork", subtitle: "House rentals" },
    { city: "Galway", subtitle: "House rentals" },
    { city: "Kinsale", subtitle: "House rentals" },
    { city: "Portree", subtitle: "House rentals" },
    { city: "Fort William", subtitle: "House rentals" },
    { city: "Aviemore", subtitle: "House rentals" },
    { city: "York", subtitle: "House rentals" },
    { city: "Bath", subtitle: "House rentals" },
    { city: "Oxford", subtitle: "House rentals" },
    { city: "Cambridge", subtitle: "House rentals" },
    { city: "Edinburgh", subtitle: "House rentals" },
    { city: "Dublin", subtitle: "House rentals" },
    { city: "Belfast", subtitle: "House rentals" },
    { city: "Cardiff", subtitle: "House rentals" },
    { city: "Manchester", subtitle: "House rentals" },
    { city: "Liverpool", subtitle: "House rentals" },
    { city: "Bristol", subtitle: "House rentals" },
    { city: "Brighton", subtitle: "House rentals" },
    { city: "Canterbury", subtitle: "House rentals" },
    { city: "Winchester", subtitle: "House rentals" },
    { city: "Salisbury", subtitle: "House rentals" },
    { city: "Exeter", subtitle: "House rentals" },
    { city: "Plymouth", subtitle: "House rentals" },
    { city: "Falmouth", subtitle: "House rentals" },
    { city: "Padstow", subtitle: "House rentals" },
  ];

  const highlights = [
    { title: "Top 10% of homes", text: "This home is highly ranked based on ratings, reviews and reliability." },
    { title: "Near Anmok Beach", text: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." },
    { title: "Cozy home with a fireplace", text: "A cozy private home with a fireplace gives your group space to cook and settle in." },
    { title: "Seamless check-in experience", text: "100% of recent guests gave the check-in process a 5-star rating." },
  ];

  return (
    <main className="page-Listing">
      {/* ── Header / Navigation ── */}
      <header className="page-Listing__header">
        <Navigation
          onSearchClick={() => navigateTo("/")}
          onAnywhereClick={() => navigateTo("/")}
          onAnyWeekClick={() => navigateTo("/")}
          onAddGuestsClick={() => navigateTo("/")}
        />
        <a href="/" className="page-Listing__logo-overlay" aria-label="Airbnb home" onClick={(e) => { e.preventDefault(); navigateTo("/"); }}></a>
      </header>

      {/* ── Title Row ── */}
      <section className="page-Listing__title-row">
        <div className="page-Listing__container page-Listing__title-inner">
          <h1 className="page-Listing__title">Katani's guesthouse TAHAA</h1>
          <div className="page-Listing__title-actions">
            <Button variant="secondary" hasIcon onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v2a1 1 0 001 1h6a1 1 0 001-1v-2M12 4l-4-4-4 4M8 0v8" /></svg>
              {copied ? "Link copied!" : "Share"}
            </Button>
            <Button variant="secondary" hasIcon onClick={() => setSaved(!saved)}>
              {saved
                ? <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF385C"><path d="M8 14s-5.5-3.5-5.5-7A3 3 0 018 5a3 3 0 015.5 2C13.5 10.5 8 14 8 14z" /></svg>
                : <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M8 14s-5.5-3.5-5.5-7A3 3 0 018 5a3 3 0 015.5 2C13.5 10.5 8 14 8 14z" /></svg>
              }
              {saved ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
      </section>

      {/* ── Photos ── */}
      <section className="page-Listing__photos">
        <div className="page-Listing__container page-Listing__photos-inner">
          {showViewAllMessage && (<div className="page-Listing__toast">Viewing all 5 photos</div>)}
          <div className="page-Listing__photo-grid">
            <div className="page-Listing__photo-big">
              <img src="/images/listing-photo-1.png" alt="Living room" className="page-Listing__photo-img" />
            </div>
            <div className="page-Listing__photo-small-grid">
              <img src="/images/listing-photo-2.jpg" alt="Dining area" className="page-Listing__photo-img" />
              <img src="/images/listing-photo-3.png" alt="Bedroom" className="page-Listing__photo-img" />
              <img src="/images/listing-photo-4.png" alt="Kitchen" className="page-Listing__photo-img" />
              <div className="page-Listing__photo-small-last">
                <img src="/images/listing-photo-5.png" alt="Exterior" className="page-Listing__photo-img" />
                <Button variant="secondary" className="page-Listing__view-all-btn" onClick={() => { setShowViewAllMessage(true); setTimeout(() => setShowViewAllMessage(false), 2000); }}>View all photos</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content (left column + reservation card) ── */}
      <div className="page-Listing__container page-Listing__main">
        <div className="page-Listing__left">
          {/* ── Summary ── */}
          <section className="page-Listing__summary">
            <Text as="h2" variant="title">Entire home in Gangneung-si, South Korea</Text>
            <Text variant="body-sm" tone="secondary">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</Text>
          </section>

          <hr className="page-Listing__divider" />

          {/* ── Guest Favourite ── */}
          <section className="page-Listing__guest-favourite">
            <div className="page-Listing__gf-left">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <path d="M9 9h.01M15 9h.01" />
              </svg>
              <div className="page-Listing__gf-label">
                <span>Guest</span>
                <span>favourite</span>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <path d="M9 9h.01M15 9h.01" />
              </svg>
            </div>
            <div className="page-Listing__gf-center">
              One of the most loved homes on Airbnb, according to guests
            </div>
            <div className="page-Listing__gf-right">
              <div className="page-Listing__gf-rating-block">
                <strong>4.98</strong>
                <div className="page-Listing__gf-stars">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4L2.2 6.2l4-.6z" /></svg>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4L2.2 6.2l4-.6z" /></svg>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4L2.2 6.2l4-.6z" /></svg>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4L2.2 6.2l4-.6z" /></svg>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4L2.2 6.2l4-.6z" /></svg>
                </div>
              </div>
              <div className="page-Listing__gf-divider" />
              <div className="page-Listing__gf-reviews-block">
                <strong>487</strong>
                <span>Reviews</span>
              </div>
            </div>
          </section>

          <hr className="page-Listing__divider" />

          {/* ── Highlights ── */}
          <section className="page-Listing__highlights">
            {highlights.map((h, i) => (
              <div key={i} className="page-Listing__highlight-row">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="page-Listing__highlight-icon">
                  {i === 0 && <><path d="M6 9H4.5a2.5 2.5 0 010-5H6" /><path d="M18 9h1.5a2.5 2.5 0 000-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22" /><path d="M18 2H6v7a6 6 0 0012 0V2z" /></>}
                  {i === 1 && <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></>}
                  {i === 2 && <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z" />}
                  {i === 3 && <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /><circle cx="12" cy="16" r="1" fill="#222" /></>}
                </svg>
                <div className="page-Listing__highlight-text">
                  <Text variant="body"><strong>{h.title}</strong></Text>
                  <Text variant="body-sm" tone="secondary">{h.text}</Text>
                </div>
              </div>
            ))}
          </section>

          <hr className="page-Listing__divider" />

          {/* ── Host ── */}
          <section className="page-Listing__host">
            <div className="page-Listing__host-avatar">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="23" fill="#DDDDDD" />
                <circle cx="24" cy="18" r="8" fill="#717171" />
                <path d="M10 42c0-7.7 6.3-14 14-14s14 6.3 14 14" fill="#717171" />
              </svg>
            </div>
            <div className="page-Listing__host-info">
              <Text variant="body"><strong>Hosted by 은지</strong></Text>
              <Text variant="body-sm" tone="secondary">Superhost · 6 years hosting</Text>
            </div>
            <Link variant="inline" size="sm" href="#" className="page-Listing__host-learn">Learn more about the host</Link>
          </section>

          <hr className="page-Listing__divider" />

          {/* ── Translation Notice ── */}
          <section className="page-Listing__translation-notice">
            <Text variant="body-sm" tone="secondary">Some info has been automatically translated.</Text>
            <Link href="#" className="page-Listing__show-original">Show original</Link>
          </section>

          <hr className="page-Listing__divider" />

          {/* ── About This Place ── */}
          <section className="page-Listing__about">
            <Text as="p" variant="body">
              This is 'Stay 2572', located on the way to Anmok Coffee Street.<br />
              We will try to provide a complete 'rest' for our guests.<br />
              Stay 2572 provides a 40-pyeong space used by the host as a private house.<br />
              (This is for 4 people)
            </Text>
            <button className="page-Listing__show-more-btn" onClick={() => setShowDescription(!showDescription)}>
              <span className="page-Listing__show-more-text">{showDescription ? "Show less" : "Show more"}</span> <span className="page-Listing__show-more-chevron">{showDescription ? "‹" : "›"}</span>
            </button>
            {showDescription && (
              <div style={{ marginTop: "16px" }}><Text as="p" variant="body">
                <strong>Amenities:</strong> WiFi, Kitchen, Washing machine, Air conditioning, Heating, Dedicated workspace<br />
                <strong>Neighborhood:</strong> Close to Anmok Coffee Street, 8-min walk to the beach, convenient bus access<br />
                <strong>House rules:</strong> No smoking, No pets, No parties or events, Check-in after 3:00 PM, Checkout before 11:00 AM</Text></div>)}
          </section>

          <hr className="page-Listing__divider" />

          {/* ── Where You'll Sleep ── */}
          <section className="page-Listing__sleep">
            <Text as="h2" variant="title">Where you'll sleep</Text>
            <div className="page-Listing__bedroom-grid">
              <div className="page-Listing__bedroom-card">
                <img src="/images/listing-photo-3.png" alt="Bedroom 1" className="page-Listing__bedroom-img" />
                <div className="page-Listing__bedroom-info">
                  <Text variant="body"><strong>Bedroom 1</strong></Text>
                  <Text variant="body-sm" tone="secondary">1 queen bed</Text>
                </div>
              </div>
              <div className="page-Listing__bedroom-card">
                <img src="/images/bedroom-2-hotel.jpg" alt="Bedroom 2" className="page-Listing__bedroom-img" />
                <div className="page-Listing__bedroom-info">
                  <Text variant="body"><strong>Bedroom 2</strong></Text>
                  <Text variant="body-sm" tone="secondary">1 queen bed</Text>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ── Reservation Card ── */}
        <aside className="page-Listing__reservation">
          <div className="page-Listing__reservation-card">
            <div className="page-Listing__reservation-header">
              <div className="page-Listing__reservation-price">
                <span className="page-Listing__original-price">$500</span>
                <span className="page-Listing__current-price">${pricePerNight}</span>
                <span className="page-Listing__unit">night</span>
              </div>
              <div className="page-Listing__reservation-rating">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4L2.2 6.2l4-.6z" /></svg>
                <strong>4.99</strong>
                <span>·</span>
                <span>337 reviews</span>
              </div>
            </div>

            <div className="page-Listing__selector-wrapper">
              <div className="page-Listing__selector-top">
                <div className="page-Listing__selector-left">
                  <p className="page-Listing__selector-label">CHECK-IN</p>
                  <input
                    type="date"
                    className="page-Listing__date-field"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
                <div className="page-Listing__selector-divider-v" />
                <div className="page-Listing__selector-right">
                  <p className="page-Listing__selector-label">CHECKOUT</p>
                  <input
                    type="date"
                    className="page-Listing__date-field"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>
              <div className="page-Listing__selector-divider-h" />
              <div className="page-Listing__selector-bottom" onClick={() => setShowGuestPicker(!showGuestPicker)} style={{ position: "relative" }}>
                <p className="page-Listing__selector-label">GUESTS</p>
                <p className="page-Listing__selector-value">{guests} guest{guests !== 1 ? "s" : ""}</p>
                {showGuestPicker && (
                  <div className="page-Listing__guest-popover" onClick={(e) => e.stopPropagation()}>
                    <div className="page-Listing__guest-row">
                      <div className="page-Listing__guest-label">
                        <span className="page-Listing__guest-label-title">Adults</span>
                        <span className="page-Listing__guest-label-sub">Age 13+</span>
                      </div>
                      <div className="page-Listing__guest-controls">
                        <button onClick={() => setAdults(Math.max(1, adults - 1))}>−</button>
                        <span className="page-Listing__guest-count">{adults}</span>
                        <button onClick={() => setAdults(adults + 1)}>+</button>
                      </div>
                    </div>
                    <div className="page-Listing__guest-row">
                      <div className="page-Listing__guest-label">
                        <span className="page-Listing__guest-label-title">Children</span>
                        <span className="page-Listing__guest-label-sub">Ages 2–12</span>
                      </div>
                      <div className="page-Listing__guest-controls">
                        <button onClick={() => setChildren(Math.max(0, children - 1))}>−</button>
                        <span className="page-Listing__guest-count">{children}</span>
                        <button onClick={() => setChildren(children + 1)}>+</button>
                      </div>
                    </div>
                    <button className="page-Listing__guest-close" onClick={() => { setGuests(adults + children); setShowGuestPicker(false); }}>
                      Close
                    </button>
                  </div>
                )}
              </div>
            </div>

            <Button variant="primary" size="l" className="page-Listing__reserve-btn" onClick={() => { window.location.href = "/booking"; }}>
              Reserve
            </Button>
            <p className="page-Listing__notice">You won't be charged yet</p>

            <div className="page-Listing__breakdown">
              <div className="page-Listing__breakdown-row">
                <span className="page-Listing__breakdown-label page-Listing__breakdown-label--underlined">${pricePerNight} x {nights} night{nights !== 1 ? "s" : ""}</span>
                <span className="page-Listing__breakdown-value">${subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="page-Listing__breakdown-row">
                  <span className="page-Listing__breakdown-label page-Listing__breakdown-label--underlined">Long stay discount</span>
                  <span className="page-Listing__breakdown-value page-Listing__breakdown-value--discount">-${discount}</span>
                </div>
              )}
              <div className="page-Listing__breakdown-row">
                <span className="page-Listing__breakdown-label page-Listing__breakdown-label--underlined">Cleaning fee</span>
                <span className="page-Listing__breakdown-value">${cleaningFee}</span>
              </div>
              <div className="page-Listing__breakdown-row">
                <span className="page-Listing__breakdown-label page-Listing__breakdown-label--underlined">Service fee</span>
                <span className="page-Listing__breakdown-value">${serviceFee}</span>
              </div>
            </div>

            <div className="page-Listing__total-row">
              <span className="page-Listing__total-label">Total before taxes</span>
              <span className="page-Listing__total-value">${total.toLocaleString()}</span>
            </div>
          </div>

          <Link variant="inline" size="sm" href="#" className="page-Listing__report-link">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M4 2v12M4 2h7l-1 3 1 3H4" /></svg>
            Report this listing
          </Link>
        </aside>
      </div>

      {/* ── Inspiration ── */}
      <section className="page-Listing__inspiration">
        <div className="page-Listing__container page-Listing__inspiration-inner">
          <Text as="h2" variant="title">Inspiration for future getaways</Text>
          <Tabs
            items={inspirationTabs}
            defaultTab="insp-0"
          />
          <div className="page-Listing__destination-grid">
            {inspirationDestinations.map((dest) => (
              <div key={dest.city} className="page-Listing__dest-item">
                <Link href="#" className="page-Listing__dest-link">{dest.city}</Link>
                <div className="page-Listing__dest-subtitle">{dest.subtitle}</div>
              </div>
            ))}
          </div>
          <Button variant="secondary">Show more</Button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="page-Listing__footer">
        <div className="page-Listing__container page-Listing__footer-inner">
          <div className="page-Listing__footer-columns">
            <div className="page-Listing__footer-col">
              <h4>Support</h4>
              <Link href="#" className="page-Listing__footer-link">Help Center</Link>
              <Link href="#" className="page-Listing__footer-link">AirCover</Link>
              <Link href="#" className="page-Listing__footer-link">Anti-discrimination</Link>
              <Link href="#" className="page-Listing__footer-link">Disability support</Link>
              <Link href="#" className="page-Listing__footer-link">Cancellation options</Link>
              <Link href="#" className="page-Listing__footer-link">Report neighborhood concern</Link>
            </div>
            <div className="page-Listing__footer-col">
              <h4>Hosting</h4>
              <Link href="#" className="page-Listing__footer-link">Airbnb your home</Link>
              <Link href="#" className="page-Listing__footer-link">AirCover for Hosts</Link>
              <Link href="#" className="page-Listing__footer-link">Hosting resources</Link>
              <Link href="#" className="page-Listing__footer-link">Community forum</Link>
              <Link href="#" className="page-Listing__footer-link">Hosting responsibly</Link>
              <Link href="#" className="page-Listing__footer-link">Airbnb-friendly apartments</Link>
              <Link href="#" className="page-Listing__footer-link">Join a free Hosting class</Link>
            </div>
            <div className="page-Listing__footer-col">
              <h4>Airbnb</h4>
              <Link href="#" className="page-Listing__footer-link">2026 Summer Release</Link>
              <Link href="#" className="page-Listing__footer-link">Newsroom</Link>
              <Link href="#" className="page-Listing__footer-link">New features</Link>
              <Link href="#" className="page-Listing__footer-link">Careers</Link>
              <Link href="#" className="page-Listing__footer-link">Investors</Link>
              <Link href="#" className="page-Listing__footer-link">Gift cards</Link>
              <Link href="#" className="page-Listing__footer-link">Airbnb.org emergency stays</Link>
            </div>
          </div>
          <div className="page-Listing__footer-bottom">
            <div className="page-Listing__footer-bottom-left">
              <span>© 2026 Airbnb, Inc.</span>
              <span className="page-Listing__footer-dot">·</span>
              <Link href="#" className="page-Listing__footer-bottom-link">Privacy</Link>
              <span className="page-Listing__footer-dot">·</span>
              <Link href="#" className="page-Listing__footer-bottom-link">Terms</Link>
              <span className="page-Listing__footer-dot">·</span>
              <Link href="#" className="page-Listing__footer-bottom-link">Your Privacy Choices</Link>
            </div>
            <div className="page-Listing__footer-bottom-right">
              <span>English (US)</span>
              <span className="page-Listing__footer-dot">·</span>
              <span>₩ KRW</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}


