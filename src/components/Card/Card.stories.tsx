import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=232-1780";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    onFavoriteClick: fn(),
    onCloseClick: fn(),
    onCardClick: fn(),
    onReserveClick: fn(),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: 289,
    rating: 4.91,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    await userEvent.click(card);
    expect(args.onCardClick).toHaveBeenCalled();
  },
};

export const Sleep: Story = {
  args: {
    variant: "sleep",
    title: "Bedroom 2",
    subtitle: "2 single beds",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Discount: Story = {
  args: {
    variant: "discount",
    title: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    dates: "Oct 23 - 28",
    price: 289,
    originalPrice: 289,
    totalPrice: 120,
    rating: 4.91,
    reviewCount: 484,
    badge: "Superhost",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Map: Story = {
  args: {
    variant: "map",
    title: "Groveland, California",
    dates: "Apr 17-22",
    price: 289,
    rating: 4.91,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    const closeBtn = canvas.getByLabelText("Close");
    await userEvent.click(closeBtn);
    expect(args.onCloseClick).toHaveBeenCalled();
  },
};

export const Reservation: Story = {
  args: {
    variant: "reservation",
    pricePerNight: 500,
    discountedPrice: 440,
    rating: 4.99,
    reviewCount: 337,
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: 1,
    priceBreakdown: [
      { label: "500 x 5 nights", value: 2500 },
      { label: "Long stay discount", value: 300, isDiscount: true },
      { label: "Cleaning fee", value: 200 },
      { label: "Service fee", value: 0 },
    ],
    totalPrice: 2400,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    const button = within(card).getByTestId("ds-button");
    await userEvent.click(button);
    expect(args.onReserveClick).toHaveBeenCalled();
  },
};

export const ReservationConfirmation: Story = {
  args: {
    variant: "reservation-confirmation",
    thumbnail: "",
    propertyType: "Entire cabin",
    title: "Glacier Pines Cabin (New Hot Tub Installed!)",
    rating: 4.66,
    reviewCount: 110,
    isSuperhost: true,
    priceBreakdown: [
      { label: "500 x 5 nights", value: 2500 },
      { label: "Long stay discount", value: 300, isDiscount: true },
      { label: "Cleaning fee", value: 200 },
      { label: "Service fee", value: 0 },
    ],
    totalPrice: 2400,
    currency: "USD",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const Favorite: Story = {
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: 289,
    rating: 4.91,
    isFavorite: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const heartBtn = canvas.getByLabelText("Remove from favorites");
    await userEvent.click(heartBtn);
    expect(args.onFavoriteClick).toHaveBeenCalled();
  },
};
