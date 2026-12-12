import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=234-2096&m=dev";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Top navigation bar with three variants: main (full nav bar), stays (compact search pill), and expandedStays (expanded search form).",
      },
    },
  },
  args: {
    onSearchClick: fn(),
    onAnywhereClick: fn(),
    onAnyWeekClick: fn(),
    onAddGuestsClick: fn(),
    onLoginClick: fn(),
    onHostClick: fn(),
    onWhereClick: fn(),
    onCheckInClick: fn(),
    onCheckOutClick: fn(),
    onWhoClick: fn(),
    onGlobeClick: fn(),
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["main", "stays", "expandedStays"],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { variant: "main" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");

    await userEvent.click(canvas.getByText("Anywhere"));
    await expect(args.onAnywhereClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Any week"));
    await expect(args.onAnyWeekClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Add guests"));
    await expect(args.onAddGuestsClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByLabelText("Search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Become a Host"));
    await expect(args.onHostClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByLabelText("Language"));
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);

    await expect(nav).toBeInTheDocument();
  },
};

export const Stays: Story = {
  args: { variant: "stays" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-nav");

    await userEvent.click(canvas.getByText("Anywhere"));
    await expect(args.onAnywhereClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Any week"));
    await expect(args.onAnyWeekClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Add guests"));
    await expect(args.onAddGuestsClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByLabelText("Search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);

    await expect(nav).toBeInTheDocument();
  },
};

export const ExpandedStays: Story = {
  args: { variant: "expandedStays" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-nav");

    await userEvent.click(canvas.getByText("Where"));
    await expect(args.onWhereClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Check-in"));
    await expect(args.onCheckInClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Check-out"));
    await expect(args.onCheckOutClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Who"));
    await expect(args.onWhoClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByLabelText("Search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);

    await expect(nav).toBeInTheDocument();
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 24 }}>
      <Navigation {...args} variant="main" />
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
        <Navigation {...args} variant="stays" style={{ width: 352 }} />
        <Navigation {...args} variant="expandedStays" style={{ width: 743 }} />
      </div>
    </div>
  ),
};
