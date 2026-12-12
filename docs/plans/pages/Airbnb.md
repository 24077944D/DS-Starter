---
kind: page
site: Airbnb
revision: 12
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/Listing.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "2402c31cfe9382a594491acb4f81d081d707bbed77651866043f9f1e7607ab39",
      "cssHash": "df976fe6b84ee21af64b614644487fece318ec492a0bc2990f45c31c7d7efaaf",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Tabs": {
      "codeHash": "8680947894be4c7fcea79f6bb8341e7c80ba01586a5485fddbc6221c1f8e1b33",
      "cssHash": "1a41eac5ef4509aa57e21ccfae54c296562da07654a69ea49094250d8007df29",
      "dependencyHash": "0e771f13c2ce8c4464acfe15ddbd5a7003ad656b0a6b5a62e798ce00c105edc2",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "ae25e81221b231b3bbd6ce774dc4d5e9e414904a1125a870172b1512f49cd34c",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Button": {
      "codeHash": "c08f05ffb88e39fd5c8a4dc662abe12a530c0549c793f12aa23e825629c0d26a",
      "cssHash": "d0b00eb69004d8d44e1e4a9e4163b675aa6320c5791a55b4deb8b10556cdf233",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Card": {
      "codeHash": "d09ca073631184b9545da06c004b07bdefc731cd2d2077f56e973a9826b107b1",
      "cssHash": "c210710957aab4a7f78d166316bd531cbd356b9acc8a5a4df2b02fa63167450f",
      "dependencyHash": "0ad10cfc6bb9ca169e985b929db813b090ff3b3dd234f9dd7afa66af802035f4",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Chip": {
      "codeHash": "9a4e64ef97ea71b4351f19729beacc54f2fda22dda9fba50e8548238b7f77f45",
      "cssHash": "e140c6e66c586d75d1b25f2d86347c5ee963c71925944a2882afabf35b9b7f59",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    },
    "Badge": {
      "codeHash": "bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2",
      "cssHash": "0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "83a9c0a4fa806f45d1c0674bc7e3a260d64db5a8a51c17fb7adc05c95de42cb1"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-docs/specs/plan.md Home section; my-website/figma/Home.png",
      "responsive": "Desktop 1440px; margins 80px (Inspiration/Footer 48px); 4 stay cards per row",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {"id": "logo", "component": "IconButton", "props": {"label": "Airbnb home"}, "children": [], "states": ["default"]},
            {"id": "nav", "component": "Navigation", "props": {"variant": "main"}, "children": [], "states": ["default"]},
            {"id": "become-host", "component": "Link", "props": {"href": "#"}, "children": ["Become a Host"], "states": ["default"]},
            {"id": "globe", "component": "IconButton", "props": {"label": "Choose language"}, "children": [], "states": ["default"]},
            {"id": "menu", "component": "IconButton", "props": {"label": "Main menu"}, "children": [], "states": ["default"]}
          ]
        },
        {
          "id": "hero",
          "items": [
            {"id": "hero-title", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["Start Your Trip with Airbnb"], "states": ["default"]},
            {"id": "service-tabs", "component": "Tabs", "props": {"items": [{"id": "all", "label": "All", "content": ""}, {"id": "homes", "label": "Homes", "content": ""}, {"id": "hotels", "label": "Hotels", "content": ""}, {"id": "experiences", "label": "Experiences", "content": ""}, {"id": "services", "label": "Services", "content": ""}], "defaultTab": "all"}, "children": [], "states": ["default"]},
            {"id": "search-bar", "component": "Search", "props": {"label": "Search stays", "size": "lg"}, "children": [], "states": ["default"]}
          ]
        },
        {
          "id": "reservations",
          "items": [
            {"id": "reservations-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Your reservations"], "states": ["default"]},
            {"id": "reservation-1", "component": "Card", "props": {"variant": "reservation", "title": "tiny house, tiny farm", "subtitle": "CANCELED", "badge": "Reservation code: XMPQKAPZ6D"}, "children": [], "states": ["default"]},
            {"id": "reservation-2", "component": "Card", "props": {"variant": "reservation", "title": "tiny house, tiny farm", "subtitle": "CANCELED", "badge": "Reservation code: XMPQKAPZ6D"}, "children": [], "states": ["default"]},
            {"id": "reservation-3", "component": "Card", "props": {"variant": "reservation", "title": "tiny house, tiny farm", "subtitle": "CANCELED", "badge": "Reservation code: XMPQKAPZ6D"}, "children": [], "states": ["default"]},
            {"id": "reservation-4", "component": "Card", "props": {"variant": "reservation", "title": "tiny house, tiny farm", "subtitle": "CANCELED", "badge": "Reservation code: XMPQKAPZ6D"}, "children": [], "states": ["default"]}
          ]
        },
        {
          "id": "stay-seoul",
          "items": [
            {"id": "stay-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Stay in Seoul"], "states": ["default"]},
            {"id": "chip-hotels", "component": "Chip", "props": {"selected": true}, "children": ["Hotels"], "states": ["default", "hover", "active", "focus"]},
            {"id": "chip-motel", "component": "Chip", "props": {"selected": false}, "children": ["Motel"], "states": ["default", "hover", "active", "focus"]},
            {"id": "chip-guesthouse", "component": "Chip", "props": {"selected": false}, "children": ["Guesthouse"], "states": ["default", "hover", "active", "focus"]},
            {"id": "chip-resort", "component": "Chip", "props": {"selected": false}, "children": ["Resort"], "states": ["default", "hover", "active", "focus"]},
            {"id": "stay-1", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-2", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-3", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-4", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-5", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-6", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-7", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-8", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-9", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-10", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-11", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]},
            {"id": "stay-12", "component": "Card", "props": {"variant": "default", "title": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "pricePerNight": 289, "rating": 4.91, "isFavorite": false}, "children": [], "states": ["default"]}
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {"id": "inspiration-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Inspiration for future getaways"], "states": ["default"]},
            {"id": "inspiration-tabs", "component": "Tabs", "props": {"items": [], "defaultTab": ""}, "children": [], "states": ["default"]},
            {"id": "show-more", "component": "Button", "props": {"variant": "secondary"}, "children": ["Show more"], "states": ["default"]}
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {"id": "footer-support", "component": "Link", "props": {"href": "#"}, "children": ["Support"], "states": ["default"]},
            {"id": "footer-hosting", "component": "Link", "props": {"href": "#"}, "children": ["Hosting"], "states": ["default"]},
            {"id": "footer-airbnb", "component": "Link", "props": {"href": "#"}, "children": ["Airbnb"], "states": ["default"]},
            {"id": "footer-copyright", "component": "Text", "props": {}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]}
          ]
        }
      ],
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "my-docs/specs/plan.md Listing Detail section; my-website/figma/Listing.png",
      "responsive": "Desktop 1440px; margins 80px (Header/Title/Photos), 160px (sections 4-10), 48px (Inspiration/Footer)",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {"id": "logo", "component": "IconButton", "props": {"label": "Airbnb home", "href": "/"}, "children": [], "states": ["default"]},
            {"id": "nav", "component": "Navigation", "props": {"variant": "main"}, "children": [], "states": ["default"]},
            {"id": "become-host", "component": "Link", "props": {"href": "#"}, "children": ["Become a Host"], "states": ["default"]},
            {"id": "globe", "component": "IconButton", "props": {"label": "Choose language"}, "children": [], "states": ["default"]},
            {"id": "menu", "component": "IconButton", "props": {"label": "Main menu"}, "children": [], "states": ["default"]}
          ]
        },
        {
          "id": "title-row",
          "items": [
            {"id": "listing-title", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길"], "states": ["default"]},
            {"id": "share-btn", "component": "Button", "props": {"variant": "secondary", "hasIcon": true}, "children": ["공유하기"], "states": ["default"]},
            {"id": "save-btn", "component": "Button", "props": {"variant": "secondary", "hasIcon": true}, "children": ["저장"], "states": ["default"]}
          ]
        },
        {
          "id": "photos",
          "items": [
            {"id": "photo-big", "component": "Card", "props": {"variant": "default"}, "children": [], "states": ["default"]},
            {"id": "photo-small-1", "component": "Card", "props": {"variant": "default"}, "children": [], "states": ["default"]},
            {"id": "photo-small-2", "component": "Card", "props": {"variant": "default"}, "children": [], "states": ["default"]},
            {"id": "photo-small-3", "component": "Card", "props": {"variant": "default"}, "children": [], "states": ["default"]},
            {"id": "photo-small-4", "component": "Card", "props": {"variant": "default"}, "children": [], "states": ["default"]},
            {"id": "view-all-photos", "component": "Button", "props": {"variant": "secondary"}, "children": ["사진 모두 보기"], "states": ["default"]}
          ]
        },
        {
          "id": "summary",
          "items": [
            {"id": "summary-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Entire home in Gangneung-si, South Korea"], "states": ["default"]},
            {"id": "summary-details", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"], "states": ["default"]}
          ]
        },
        {
          "id": "guest-favourite",
          "tag": "div",
          "items": [
            {"id": "gf-badge", "component": "Badge", "props": {"tone": "neutral"}, "children": ["Guest favourite"], "states": ["default"]},
            {"id": "gf-text", "component": "Text", "props": {"variant": "body-sm"}, "children": ["One of the most loved homes on Airbnb, according to guests"], "states": ["default"]},
            {"id": "gf-rating", "component": "Text", "props": {"variant": "body"}, "children": ["4.98"], "states": ["default"]},
            {"id": "gf-reviews", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["487 Reviews"], "states": ["default"]}
          ]
        },
        {
          "id": "translation-notice",
          "tag": "div",
          "items": [
            {"id": "tn-text", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["Some info has been automatically translated."], "states": ["default"]},
            {"id": "tn-link", "component": "Link", "props": {"variant": "inline", "size": "sm"}, "children": ["Show original"], "states": ["default"]}
          ]
        },
        {
          "id": "about",
          "items": [
            {"id": "about-text", "component": "Text", "props": {"as": "p", "variant": "body"}, "children": ["This is' stay 2572 ', located on the way to Anmok Coffee Street. We will try to provide a complete 'rest' for our guests. Stay 2572 provides a 40-pyeong space used by the host as a private house. (This is for 4 people)"], "states": ["default"]},
            {"id": "show-more", "component": "Button", "props": {"variant": "secondary"}, "children": ["Show more"], "states": ["default"]}
          ]
        },
        {
          "id": "sleep",
          "items": [
            {"id": "sleep-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Where you'll sleep"], "states": ["default"]},
            {"id": "bedroom-1", "component": "Card", "props": {"variant": "sleep", "title": "Bedroom 1", "subtitle": "1 queen bed"}, "children": [], "states": ["default"]},
            {"id": "bedroom-2", "component": "Card", "props": {"variant": "sleep", "title": "Bedroom 2", "subtitle": "1 queen bed"}, "children": [], "states": ["default"]}
          ]
        },
        {
          "id": "reservation",
          "items": [
            {"id": "res-card", "component": "Card", "props": {"variant": "reservation", "originalPrice": 500, "pricePerNight": 440, "rating": 4.99, "reviewCount": 337, "checkIn": "2/6/2023", "checkOut": "2/11/2023", "guests": 1, "priceBreakdown": [{"label": "500 x 5 nights", "value": 2500}, {"label": "Long stay discount", "value": -300, "isDiscount": true}, {"label": "Cleaning fee", "value": 200}, {"label": "Service fee", "value": 0}], "totalPrice": 2400}, "children": [], "states": ["default"]},
            {"id": "report-link", "component": "Link", "props": {"variant": "inline", "size": "sm"}, "children": ["리스팅 신고하기"], "states": ["default"]}
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {"id": "inspiration-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Inspiration for future getaways"], "states": ["default"]},
            {"id": "inspiration-tabs", "component": "Tabs", "props": {"items": [], "defaultTab": ""}, "children": [], "states": ["default"]},
            {"id": "show-more-btn", "component": "Button", "props": {"variant": "secondary"}, "children": ["Show more"], "states": ["default"]}
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {"id": "footer-support", "component": "Link", "props": {"href": "#"}, "children": ["Support"], "states": ["default"]},
            {"id": "footer-hosting", "component": "Link", "props": {"href": "#"}, "children": ["Hosting"], "states": ["default"]},
            {"id": "footer-airbnb", "component": "Link", "props": {"href": "#"}, "children": ["Airbnb"], "states": ["default"]},
            {"id": "footer-copyright", "component": "Text", "props": {}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]}
          ]
        }
      ],
      "layout": {},
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data | my-docs/specs/plan.md Home + Listing Detail sections; my-website/figma/Home.png; my-website/figma/Listing.png | Home: 6 sections. Listing: 11 sections (Highlights skipped per user choice) | CONFIRMED |
| Parts, public props, eligible scope | pnpm ds:catalog output | Navigation, Link, Tabs, Search, Card, Chip, Badge (approved_scope); IconButton, Text, Button (starter); Icon (stale - needs review) | CONFIRMED |
| Routes, events, demo outcomes | my-docs/specs/plan.md Actions | Search filters cards, tabs/chips select only, hearts toggle, Reserve goes to /booking | CONFIRMED |
| Layout tokens, viewports | my-docs/specs/plan.md Design rules | 1440px desktop, 80px margins (Header/Title/Photos), 160px (sections 4-10), 48px (Inspiration/Footer) | CONFIRMED |
| Icon component | docs/plans/components/Icon.md revision 3 | Added 11 new icons: share, heart, heart-filled, globe, menu, flag, info, star, star-filled, leaf, arrow-left | CONFIRMED (approved) |
| Tile/CalloutIcon | Catalog status | Tile: stale (needs review). CalloutIcon: unverified. Highlights section skipped. Guest favourite/Translation notice use plain divs. | CONFIRMED |
