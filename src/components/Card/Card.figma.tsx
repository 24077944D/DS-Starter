/* @ds-generated 4650abfccde1267b — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Cards (232:1780)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(Card, "https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=232-1780", {
  props: {
    variant: figma.enum("cardType", {
      "Default Card": "default",
      "Sleep Card": "sleep",
      "Discount Card": "discount",
      "Map Card": "map",
      "Reservation Card": "reservation",
      "Reservation Confirmation Card": "reservation-confirmation",
    }),
  },
  example: ({ variant }) => (
    <Card variant={variant} />
  ),
});
