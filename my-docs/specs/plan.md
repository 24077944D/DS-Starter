# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-
- Mood words: Clean, warm, inviting

### Token intent

- Main action: Primary buttons (Reserve, Next)
- Text: Headings dark, body lighter
- Notes: Colors and fonts come from the Figma file through the kit's tokens.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | "Reserve" on listing, "Next" on booking, "Show more", "Change" buttons, "공유하기", "저장" | Story 1, Story 2 |
| IconButton | Heart icon, share icon, globe button, menu button, back button, round search button | Story 1, Story 2, FR-006 |
| Link | "Become a Host", "Show original", "Full policy", "Price breakdown", "GBP", "리스팅 신고하기" | FR-001, FR-002 |
| Card | Stay summary on booking, bedroom cards on listing, reservation card on listing | Story 1, Story 2 |
| RadioButton | Payment choices in Step 1 of booking | Story 2, FR-004 |
| Search | Search pill in header ("Anywhere", "Any week", "Add guests") | FR-006 |
| Icon | Share, heart, globe, menu, flag, info, diamond, arrow icons | Story 1, Story 2, FR-006 |
| Text | All headings, labels, body text across every page | Story 1, Story 2 |
| Tile | Guest favourite box, translation notice box on listing | Story 1 |
| Badge | "Guest favourite" label on listing and booking | Story 1, Story 2 |
| CalloutIcon | Highlights rows on listing, notice box on booking | Story 1, Story 2 |
| Navigation | Header navigation bar | FR-006 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Showing stays you can browse and book (demo) | Story 3 |
| Listing Detail | /listing | Listing Detail | Showing one stay with its photos, details, bedrooms and price | Story 1, FR-001, FR-003 |
| Booking Confirmation | /booking | Booking Confirmation | Showing the steps to confirm and pay, next to a summary of the stay and its price | Story 2, FR-002, FR-004, FR-005 |

### Sections and copy

#### Home (/)

Figma: https://www.figma.com/design/rTPP3931MAGu51GDfrE4rn/Untitled?node-id=0-1&t=uN1zO5lekyK5GtHT-1

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation, IconButton, Link | Logo on the left. On the right: "Become a Host", a globe IconButton, and the menu IconButton with profile picture |
| Hero | Text, Tabs, Search, Button | Big background photo with title "Start Your Trip with Airbnb". 5 service tabs: "All", "Homes", "Hotels", "Experiences", "Services" ("All" selected). Search bar: "Where", "Check-in", "Check-out", "Who", round search Button |
| Your reservations | Card, Text | 4 cards in a row. Each: "Your reservation", "CANCELED", stay name, reservation code. Cards: "tiny house, tiny farm", "CANCELED", "Reservation code: XMPQKAPZ6D". Row scrolls sideways because 4th card doesn't fit |
| Stay in Seoul | Text, Chip, Card, IconButton | Title: "Stay in Seoul". 4 chips: "Hotels", "Motel", "Guesthouse", "Resort" ("Hotels" selected). 12 stay cards. Each card: "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night", rating "4.91", heart IconButton. All 12 cards identical |
| Inspiration | Tabs, Link, Button | Title: "Inspiration for future getaways". 8 tabs. List of places. "Show more" Button. Use the same words as Figma |
| Footer | Link, Text | 3 columns of links: "Support", "Hosting", "Airbnb". Bottom line: "© 2026 Airbnb, Inc.". Use the same words as Figma |

#### Listing Detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation, IconButton, Link, Search | Logo picture left. Search pill: "Anywhere", "Any week", "Add guests", round search button. Right: link "Become a Host", globe IconButton, menu IconButton with profile picture |
| Title row | Text, Button, IconButton | Title: "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길". Right: "공유하기" Button with share Icon, "저장" Button with heart Icon |
| Photos | Card, Button, Icon | 1 big picture left, 4 small pictures right (2 rows × 2). "사진 모두 보기" Button on last picture. All pictures: picture none |
| Summary | Text | "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms" |
| Guest favourite box | Tile, Badge, Icon, Text | "Guest favourite" between two leaf pictures, "One of the most loved homes on Airbnb, according to guests", rating "4.98" with 5 stars, "487" "Reviews" |
| Highlights | CalloutIcon, Text, Link | Row 1: "Top 10% of homes" — "This home is highly ranked based on ratings, reviews and reliability." Row 2: "Near Anmok Beach" — "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." Row 3: "Roomy home with a full kitchen" — "A roomy private home with a full kitchen gives your group space to cook and settle in." Row 4: "Guests praise the cleanliness" — "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home." Row 5: "Hosted by (host name)" — "Superhost" · "6 years hosting". Line: "Learn more about summaries" with info Icon. All pictures: none |
| Translation notice | Tile, Link | Grey box: "Some info has been automatically translated." Link: "Show original" |
| About this place | Text, Button | "This is' stay 2572 ', located on the way to Anmok Coffee Street." / "We will try to provide a complete 'rest' for our guests." / "Stay 2572 provides a 40-pyeong space used by the host as a private house." / "(This is for 4 people)". Button: "Show more" |
| Where you'll sleep | Card, Text | Title: "Where you'll sleep". Card 1: "Bedroom 1", "1 queen bed", picture none. Card 2: "Bedroom 2", "1 queen bed", picture none |
| Reservation card | Card, Button, Text, Link | Old price "$500" crossed out, "$440" "night", rating "4.99", "337 reviews". "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest". Button: "Reserve". Small text: "You won't be charged yet". Price lines: "500 x 5 nights · $2,500", "Long stay discount · -$300", "Cleaning fee · $200", "Service fee · $0". "Total before taxes" "$2,400". Link: "리스팅 신고하기" with flag Icon |
| Inspiration | Card, Text | Destination cards. Copy from the Figma design. |
| Footer | Link, Text | Copyright + links. Copy from the Figma design. |

#### Booking Confirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation, IconButton, Link | Logo picture left. Right: link "Become a Host", globe IconButton, menu IconButton with profile picture |
| Title row | IconButton, Text | Round back IconButton with arrow. Title: "Confirm and pay" |
| Step 1 box | RadioButton, Text, Button | Title: "1. Choose when to pay". Choice 1: "Pay £340.91 now". Choice 2: "Pay £0 now" — "£340.91 charged on 13 Jan 2027. No extra fees. More info". Choice 3: "Pay in 3 payments with Klarna" — "3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info". Button: "Next" |
| Step 2 box | Text | Title: "2. Add a payment method" |
| Step 3 box | Text | Title: "3. Review your reservation" |
| Summary card | Card, Badge, Button, Link, Text, Icon | Stay picture (picture none), name "STAY 2572", rating "4.98 (487)", label "Guest favourite". "Free cancellation" "Cancel before 21 January for a full refund." Link: "Full policy". "Dates" "22–24 Jan 2027" Button: "Change". "Guests" "1 adult" Button: "Change". "Price details". "2 nights x £170.46 · £340.91". "Total" "£340.91". Link: "GBP". Link: "Price breakdown" |
| Notice box | CalloutIcon, Text | Diamond Icon. "Rare find! This place is usually booked" |
| Inspiration | Card, Text | Destination cards. Copy from the Figma design. |
| Footer | Link, Text | Copyright + links. Copy from the Figma design. |

### Data

- Stay card: Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91. All 12 cards are the same for now. No pictures yet.
- Reservation card: tiny house, tiny farm · CANCELED · Reservation code: XMPQKAPZ6D. All 4 cards are the same. No picture yet.

### Actions

- Home, logo: goes to /.
- Home, service tabs: clicked tab becomes selected. Nothing else changes.
- Home, search bar: user can type in "Where". Search button shows only stay cards with that place. If none, shows "No stays found."
- Home, "Check-in", "Check-out", "Who": nothing, just shows them.
- Home, reservation cards: row scrolls sideways. Clicking does nothing.
- Home, chips: clicked chip becomes selected. Cards don't change.
- Home, stay card heart: toggles full/empty when clicked. Not saved.
- Home, stay card: nothing for now (will link to listing later).
- Home, inspiration tabs: clicked tab becomes selected. List stays the same.
- Home, header buttons, place links, "Show more", footer links: nothing, just shows them.
- Listing Detail, "저장" heart: toggles full/empty when clicked. Not saved after the page reloads.
- Listing Detail, "Reserve" button: goes to /booking.
- Listing Detail, logo: goes to /.
- Booking, a payment choice: the clicked choice becomes selected. Only one choice is selected at a time. No choice is selected when the page opens.
- Booking, "Next" button: shows "Thanks! This is a demo. No payment was made."
- Booking, back button: goes to /listing.
- Booking, logo: goes to /.
- All other buttons and links: nothing, just shows them (demo).

### Design rules

- Left and right page margin: 80px. Inspiration and Footer: 48px.
- Space between sections: 80px
- Cards in one row: 4 stay cards in one row. Computer only, 1440px.
- For the rest, follow Figma.
