# Spec: Airbnb

## User stories

### Story 1 — View stay details (Priority: P1)

As a guest, I want to see the photos, description, bedrooms and price of a stay so that I can decide whether to book it.

Why P1: The Listing Detail page is the core information page of the site.

Acceptance scenarios:

1. Given I am on the listing detail page, When I look at the photos section, Then I see 1 big picture on the left and 4 small pictures in 2 rows of 2 on the right, with a "사진 모두 보기" button.
2. Given I am on the listing detail page, When I click the heart icon ("저장"), Then the heart toggles between full and empty. The state is not saved after the page reloads.
3. Given I am on the listing detail page, When I look at the reservation card, Then I see the old price crossed out, the current price per night, rating, reviews, date pickers, guest selector, a "Reserve" button, and a price breakdown.

### Story 2 — Confirm and pay (Priority: P1)

As a guest, I want to choose a payment option and confirm my reservation so that I can book the stay.

Why P1: The booking flow completes the guest journey from browsing to booking.

Acceptance scenarios:

1. Given I click "Reserve" on the listing detail page, When the booking page opens, Then I see the stay summary with name "STAY 2572", rating "4.98 (487)", "Guest favourite" label, dates, guests, and price.
2. Given I am on the booking confirmation page, When I click a payment choice in Step 1, Then that choice becomes selected and the others become unselected. No choice is selected when the page opens.
3. Given I am on the booking confirmation page, When I click "Next" in Step 1, Then I see "Thanks! This is a demo. No payment was made."
4. Given I am on the booking confirmation page, When I click the back button, Then I go back to /listing.

### Story 3 — Browse stays on the home page (Priority: P1)

As a guest, I want to browse stays on the home page so that I can find one I like and go to its details.

Why P1: The home page is the entry point of the site.

Acceptance scenarios:

1. Given I open the site, When the home page loads, Then I see a header with logo, "Become a Host", globe icon and menu button; a hero with "Start Your Trip with Airbnb" title, 5 service tabs ("All" selected), and a search bar; a "Your reservations" section with 4 canceled reservation cards; a "Stay in Seoul" section with 4 chips ("Hotels" selected) and 12 stay cards; an "Inspiration for future getaways" section with 8 tabs and a "Show more" button; and a footer with 3 link columns and copyright.
2. Given I am on the home page, When I type a place in the search bar and press the search button, Then only stay cards matching that place are shown. If none match, "No stays found." is shown.
3. Given I am on the home page, When I click a service tab or a chip or an inspiration tab, Then that item becomes selected. Nothing else changes.
4. Given I am on the home page, When I click the heart on a stay card, Then it toggles between full and empty. The state is not saved after the page reloads.

## Edge cases

- When a stay has no photos, show a placeholder image.
- When a stay has no reviews, show 0 reviews.

## Functional requirements

- FR-001: The site MUST show a listing detail page with photos, description, bedrooms, highlights, and a reservation card.
- FR-002: The site MUST show a booking confirmation page with payment steps and a stay summary card.
- FR-003: Users MUST be able to toggle the heart icon ("저장") on the listing detail page (not saved after reload).
- FR-004: Users MUST be able to select one payment choice in Step 1 of the booking page (only one selected at a time).
- FR-005: The site MUST show a demo message when the user clicks "Next" on the booking page (no real booking or payment).
- FR-006: The site MUST have a header with logo, navigation, and a menu button on every page.
- FR-007: The site MUST have an inspiration section (destination cards) and a footer (copyright + links) on every page.

## Key entities

- Stay: title, location summary, photos (5), description, bedrooms (2), price per night, old price, rating, review count, highlights (5)
- Bedroom: name, bed type, picture
- Highlight: title, text, picture
- Price line: description, amount
- Payment choice: title, small text, price

## Success criteria

- SC-001: All 3 pages load and match their Figma design.

## Clarifications

### Session 2026-12-10

- Q: What voice and tone should the website use? → A: Friendly and informative (chosen in chat)
- Q: What three mood words describe the look? → A: Clean, warm, inviting (chosen in chat)
- Q: Anything else out of scope? → A: User accounts and login (chosen in chat)
- Q: What does the Home page show? → A: Header, stay list, Inspiration, Footer (chosen in chat)
- Q: What do the Inspiration section and Footer show? → A: Inspiration: destination cards. Footer: copyright + links (chosen in chat)
- Q: How will you know the website works? → A: All 3 pages load and match their Figma design (chosen in chat)
- Q: Do you have a Figma link for the Home page? → A: https://www.figma.com/design/rTPP3931MAGu51GDfrE4rn/Untitled?node-id=1-465&t=uN1zO5lekyK5GtHT-4 (chosen in chat)
- Q: Which stays appear on the Home page stay list? → A: Only STAY 2572 (Gangneung-si) (chosen in chat)
- Q: What destinations and copy does the Inspiration section show? → A: Match the Figma design (chosen in chat)
- Q: What exact copyright text and links does the Footer show? → A: Match the Figma design (chosen in chat)
- Q: What is the tab title for the Home page? → A: Home (chosen in chat)
- Q: What should the main action color do? → A: Primary buttons (Reserve, Next) (chosen in chat)
- Q: What should the text colors do? → A: Headings dark, body lighter (chosen in chat)
- Q: What happens when a stay has no photos or no reviews? → A: Show a placeholder image, show 0 reviews (chosen in chat)
- Q: What is the name of your website? → A: Airbnb (chosen in chat)
- Q: What is your website in one sentence? → A: A site to browse and book short stays (chosen in chat)
