import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { RadioButton } from "./RadioButton";

const meta = {
  title: "Components/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Choose one",
    items: [
      { value: "css", label: "Plain CSS" },
      { value: "css-modules", label: "CSS Modules" },
      { value: "tailwind", label: "Tailwind" },
      { value: "shadcn", label: "shadcn/ui" },
    ],
    defaultSelected: "css",
    orientation: "vertical",
    size: "l",
    onSelectedChange: fn(),
  },
  argTypes: {
    label: { control: "text" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    size: { control: "inline-radio", options: ["s", "l"] },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  args: { orientation: "vertical" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByTestId("ds-radiobutton");
    await expect(group).toBeInTheDocument();

    const radios = group.querySelectorAll<HTMLInputElement>('input[type="radio"]:not(:disabled)');
    const last = radios[radios.length - 1] as HTMLInputElement;
    if (last && !last.checked) {
      await userEvent.click(last);
      await expect(last).toBeChecked();
    }
  },
};

export const Horizontal: Story = {
  args: { orientation: "horizontal" },
};

export const Small: Story = {
  args: { size: "s", orientation: "vertical" },
};

export const Standalone: Story = {
  args: { items: undefined, label: undefined, defaultSelected: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const Single: Story = {
  args: { items: undefined, label: "Accept terms", defaultSelected: undefined },
};

export const WithDescription: Story = {
  args: {
    label: "Entry method",
    items: [
      { value: "keypad", label: "Keypad" },
      { value: "smartlock", label: "Smart lock", description: "Guests can open the door with a code" },
      { value: "lockbox", label: "Lockbox" },
    ],
    defaultSelected: "keypad",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    items: [
      { value: "a", label: "Available" },
      { value: "b", label: "Unavailable", disabled: true },
    ],
    defaultSelected: "a",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["l", "s"] as const).map((size) => (
        <div key={size}>
          <p style={{ marginBottom: 8, fontWeight: 600 }}>Size: {size}</p>
          <RadioButton {...args} size={size} orientation="vertical" />
        </div>
      ))}
    </div>
  ),
};

/** Every status × state combination side by side, for both sizes.
 *  Hover and Focus are CSS pseudo-classes — interact in Storybook to see them. */
export const StateMatrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const cellStyle = { display: "flex", flexDirection: "column" as const, alignItems: "center", gap: 4 };
    const headerStyle = { fontSize: 11, fontWeight: 600, color: "#717171", textTransform: "uppercase" as const };
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {(["l", "s"] as const).map((size) => (
          <div key={size}>
            <p style={{ marginBottom: 12, fontWeight: 600 }}>Size: {size}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, auto)", gap: 24, justifyItems: "center" }}>
              <span style={headerStyle}>Unchecked</span>
              <span style={headerStyle}>Checked</span>
              <span style={headerStyle}>Disabled</span>
              <span style={headerStyle}>Checked + Disabled</span>

              <div style={cellStyle}>
                <RadioButton size={size} label="Option A" name={`state-${size}`} value="a" />
              </div>
              <div style={cellStyle}>
                <RadioButton size={size} label="Option B" name={`state-${size}`} value="b" defaultSelected="b" />
              </div>
              <div style={cellStyle}>
                <RadioButton size={size} label="Unavailable" name={`dis-${size}`} value="x" disabled />
              </div>
              <div style={cellStyle}>
                <RadioButton size={size} label="Locked" name={`dis-${size}`} value="y" defaultSelected="y" disabled />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  },
};
