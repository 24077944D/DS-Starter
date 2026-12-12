import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Tile } from "./Tile";

function Icon({ d, size = 32 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = {
  house: "M3 12l9-9 9 9M5 10v10h14V10",
  dome: "M4 18V10a8 8 0 0116 0v8M4 18h16M10 18v-4h4v4",
  cabin: "M2 20h20M4 20V8l8-5 8 5v12M9 20v-5h6v5",
  tower: "M8 22V6l4-4 4 4v16M8 10h8M8 14h8M8 18h8",
  tent: "M2 20l10-16 10 16M6 20l6-10 6 10",
};

const meta = {
  title: "Components/Tile",
  component: Tile,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    children: "Tile content",
    details: "Expandable details go here.",
    variant: "base",
    disabled: false,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["base", "clickable", "selectable", "expandable"] },
    disabled: { control: "boolean" },
    selected: { control: "boolean" },
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: { variant: "base" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toBeInTheDocument();
  },
};

export const Clickable: Story = {
  args: { variant: "clickable" },
};

export const Selectable: Story = {
  args: { variant: "selectable" },
};

export const Expandable: Story = {
  args: { variant: "expandable" },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toBeInTheDocument();
  },
};

export const Selected: Story = { args: { variant: "selectable", defaultSelected: true } };

/** Figma: Property Type — icon + label clickable tiles in a grid. */
export const PropertyType: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {([
        { icon: ICONS.house, label: "House" },
        { icon: ICONS.dome, label: "Dome" },
        { icon: ICONS.cabin, label: "Cabin" },
        { icon: ICONS.tower, label: "Tower" },
        { icon: ICONS.tent, label: "Tent" },
      ] as const).map(({ icon, label }) => (
        <Tile key={label} variant="clickable" style={{ width: 166, textAlign: "center" as const }}>
          <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "center", gap: 12 }}>
            <Icon d={icon} />
            <span>{label}</span>
          </div>
        </Tile>
      ))}
    </div>
  ),
};

/** Figma: Sleep Card — a larger featured tile. */
export const SleepCard: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Tile variant="clickable" style={{ width: 207, minHeight: 143 }}>
      <div style={{ display: "flex", flexDirection: "column" as const, gap: 8 }}>
        <Icon d={ICONS.dome} />
        <span style={{ fontWeight: 590 }}>Dome stays</span>
        <span style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>Sleep in a geodesic dome surrounded by nature.</span>
      </div>
    </Tile>
  ),
};

/** Figma: Sleep Areas — small icon-only tiles in a row. */
export const SleepAreas: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      {[ICONS.house, ICONS.dome, ICONS.cabin, ICONS.tower, ICONS.tent].map((d, i) => (
        <Tile key={i} variant="clickable" style={{ width: 48, height: 48, padding: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon d={d} size={24} />
        </Tile>
      ))}
    </div>
  ),
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["base", "clickable", "selectable", "expandable"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Tile {...args} variant={variant} />
        </div>
      ))}
    </div>
  ),
};
