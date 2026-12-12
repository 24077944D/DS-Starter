import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Tabs } from "./Tabs";

function DomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 17h14M4 17V9a6 6 0 0112 0v8M8 17v-4h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BedIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2 16v-5a3 3 0 013-3h10a3 3 0 013 3v5M2 16h16M5 11h4M2 16v1M18 16v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    items: [
      { id: "overview", label: "Overview", content: "One panel per tab. Use the arrow keys to move between tabs." },
      { id: "tokens", label: "Tokens", content: "References semantic tokens only." },
      { id: "policy", label: "Policy", content: "Guards G1–G16 check this." },
    ],
    variant: "line",
    size: "md",
    orientation: "horizontal",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "pill"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  args: { variant: "line" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const Pill: Story = {
  args: { variant: "pill" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const IconLine: Story = {
  args: {
    variant: "line",
    items: [
      { id: "dome", label: "Dome", icon: <DomeIcon />, content: "Stay in a geodesic dome surrounded by nature." },
      { id: "stays", label: "Stays", icon: <BedIcon />, content: "Browse all available stays for your trip." },
      { id: "experiences", label: "Experiences", content: "Discover unique activities hosted by locals." },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["line", "pill"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["sm", "md"] as const).map((size) => (
            <Tabs key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
