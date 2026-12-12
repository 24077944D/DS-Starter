import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { TextInput } from "./TextInput";

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M7 12a5 5 0 100-10 5 5 0 000 10zM11.5 11.5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    label: "Full name",
    placeholder: "Enter your name",
    helperText: "As it appears on your ID",
    size: "md",
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    invalid: { control: "boolean" },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const WithIcon: Story = {
  args: {
    label: "Search",
    placeholder: "Search destinations",
    helperText: undefined,
    startIcon: <SearchIcon />,
  },
};

export const Error: Story = {
  args: {
    label: "Email",
    placeholder: "you@example.com",
    helperText: "Please enter a valid email address",
    invalid: true,
  },
};

export const ErrorWithIcon: Story = {
  args: {
    label: "Email",
    placeholder: "you@example.com",
    helperText: "Please enter a valid email address",
    invalid: true,
    startIcon: <SearchIcon />,
  },
};

export const NoLabel: Story = {
  args: {
    label: undefined,
    placeholder: "No label above",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled field",
    placeholder: "Cannot edit",
    helperText: "This field is disabled",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <TextInput key={size} {...args} size={size} label={`Size: ${size}`} />
      ))}
    </div>
  ),
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 700 }}>
      <TextInput label="Default" placeholder="Type here" helperText="Helper text" />
      <TextInput label="With icon" placeholder="Search" startIcon={<SearchIcon />} helperText="Helper text" />
      <TextInput label="Error" placeholder="Type here" helperText="Error message" invalid />
      <TextInput label="Error + icon" placeholder="Search" startIcon={<SearchIcon />} helperText="Error message" invalid />
      <TextInput label="No helper" placeholder="No helper below" />
      <TextInput label="Disabled" placeholder="Cannot edit" helperText="Disabled" disabled />
    </div>
  ),
};
