import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip, MapChip } from "./Chip";

const FIGMA_URL =
  "https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=234-2569";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "1",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    expect(args.onClick).toHaveBeenCalled();
  },
};

export const Selected: Story = {
  args: {
    children: "1",
    selected: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveClass("ds-chip--selected");
  },
};

export const MapChipDefault: StoryObj<typeof MapChip> = {
  render: (args) => <MapChip {...args} />,
  args: {
    children: "$99",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-map-chip");
    await expect(chip).toBeInTheDocument();
    await userEvent.click(chip);
    expect(args.onClick).toHaveBeenCalled();
  },
};

export const MapChipFavorited: StoryObj<typeof MapChip> = {
  render: (args) => <MapChip {...args} />,
  args: {
    children: "$99",
    isFavorite: true,
    onFavoriteClick: fn(),
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-map-chip");
    await expect(chip).toBeInTheDocument();
    const heart = canvas.getByLabelText("Remove from favorites");
    await userEvent.click(heart);
    expect(args.onFavoriteClick).toHaveBeenCalled();
  },
};

export const MapChipSelected: StoryObj<typeof MapChip> = {
  render: (args) => <MapChip {...args} />,
  args: {
    children: "$99",
    selected: true,
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-map-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveClass("ds-map-chip--selected");
  },
};
