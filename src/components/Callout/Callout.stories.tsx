import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout, CalloutIcon } from "./Callout";

const FIGMA_URL =
  "https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=235-2642";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PropertyHighlight: Story = {
  args: {
    variant: "propertyHighlight",
    iconName: "diamond",
    children: (
      <>
        <strong>This is a rare find.</strong>{" "}
        Hope's place on Airbnb is usually fully booked.
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-callout-icon")).toBeInTheDocument();
  },
};

export const PropertyHighlightWithTags: Story = {
  args: {
    variant: "propertyHighlight",
    iconName: "tags",
    children: (
      <>
        <strong>Great value.</strong>{" "}
        This listing is priced below similar homes in the area.
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-callout-icon")).toBeInTheDocument();
  },
};

export const PropertyHighlightWithClock: Story = {
  args: {
    variant: "propertyHighlight",
    iconName: "clock",
    children: (
      <>
        <strong>Book soon.</strong>{" "}
        This property gets booked quickly during peak season.
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
  },
};

export const Cancelation: Story = {
  args: {
    variant: "cancelation",
    title: "Your reservation",
    statusLabel: "CANCELED",
    thumbnail: (
      <div style={{ width: "100%", height: "100%", background: "var(--color-surface-raised)" }} />
    ),
    meta: "Reservation code: XMPQKAPZ6D",
    children: "tiny house, tiny farm",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
  },
};

export const StandaloneIcons: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      <CalloutIcon name="diamond" />
      <CalloutIcon name="tags" />
      <CalloutIcon name="clock" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const icons = within(canvasElement).getAllByTestId("ds-callout-icon");
    expect(icons).toHaveLength(3);
  },
};
