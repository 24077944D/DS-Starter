import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { DsButton, DsLink } from "./DsButton";

const FIGMA_URL =
  "https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=232-1522";

const meta = {
  title: "Components/DsButton",
  component: DsButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof DsButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "primary",
    size: "fullWidth",
    children: "Button",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-dsbutton");
    await expect(btn).toBeInTheDocument();
    await userEvent.click(btn);
    expect(args.onClick).toHaveBeenCalled();
  },
};

export const PrimarySmall: Story = {
  args: {
    variant: "primary",
    size: "small",
    children: "Button",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dsbutton")).toBeInTheDocument();
  },
};

export const PrimaryDisabled: Story = {
  args: {
    variant: "primary",
    size: "fullWidth",
    disabled: true,
    children: "Button",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-dsbutton");
    await userEvent.click(btn);
    expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const PrimaryLoading: Story = {
  args: {
    variant: "primary",
    size: "fullWidth",
    loading: true,
    children: "Button",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-dsbutton");
    await expect(btn).toBeInTheDocument();
    await expect(btn).toBeDisabled();
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    size: "fullWidth",
    children: "Button",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dsbutton")).toBeInTheDocument();
  },
};

export const SecondarySmall: Story = {
  args: {
    variant: "secondary",
    size: "small",
    children: "Button",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dsbutton")).toBeInTheDocument();
  },
};

export const Tertiary: Story = {
  args: {
    variant: "tertiary",
    size: "fullWidth",
    children: "Button",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dsbutton")).toBeInTheDocument();
  },
};

export const TertiarySmall: Story = {
  args: {
    variant: "tertiary",
    size: "small",
    children: "Button",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dsbutton")).toBeInTheDocument();
  },
};

export const SecondaryWithIcon: Story = {
  args: {
    variant: "secondary",
    size: "fullWidth",
    leftIcon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <g clipPath="url(#clip0_352_505)">
          <path d="M8.00052 10.1339C9.17873 10.1339 10.1339 9.17873 10.1339 8.00052C10.1339 6.82231 9.17873 5.86719 8.00052 5.86719C6.82231 5.86719 5.86719 6.82231 5.86719 8.00052C5.86719 9.17873 6.82231 10.1339 8.00052 10.1339Z" fill="white" />
          <path d="M6.0026 1.33594L4.7826 2.66927H2.66927C1.93594 2.66927 1.33594 3.26927 1.33594 4.0026V12.0026C1.33594 12.7359 1.93594 13.3359 2.66927 13.3359H13.3359C14.0693 13.3359 14.6693 12.7359 14.6693 12.0026V4.0026C14.6693 3.26927 14.0693 2.66927 13.3359 2.66927H11.2226L10.0026 1.33594H6.0026ZM8.0026 11.3359C6.1626 11.3359 4.66927 9.8426 4.66927 8.0026C4.66927 6.1626 6.1626 4.66927 8.0026 4.66927C9.8426 4.66927 11.3359 6.1626 11.3359 8.0026C11.3359 9.8426 9.8426 11.3359 8.0026 11.3359Z" fill="white" />
        </g>
        <defs>
          <clipPath id="clip0_352_505">
            <rect width="16" height="16" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
    children: "Button",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dsbutton")).toBeInTheDocument();
  },
};

export const TertiaryWithGoogleIcon: Story = {
  args: {
    variant: "tertiary",
    size: "fullWidth",
    leftIconAbsolute: true,
    leftIcon: (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M15.5 8.19c0-.54-.05-1.06-.13-1.56H8v2.96h4.22c-.18.97-.73 1.79-1.55 2.34v1.94h2.5c1.47-1.35 2.33-3.34 2.33-5.68z" fill="#4285F4" />
        <path d="M8 15.5c2.08 0 3.82-.69 5.1-1.87l-2.5-1.94c-.69.47-1.58.74-2.6.74-2 0-3.7-1.35-4.31-3.17H1.12v2.01A7.5 7.5 0 008 15.5z" fill="#34A853" />
        <path d="M3.69 9.26A4.6 4.6 0 013.45 8c0-.44.08-.86.24-1.26V4.73H1.12A7.5 7.5 0 000 8c0 1.31.34 2.54.93 3.61l2.76-2.35z" fill="#FBBC05" />
        <path d="M8 3.45c1.13 0 2.14.39 2.94 1.15l2.2-2.2C11.82 1.15 10.08.5 8 .5A7.5 7.5 0 001.12 4.73l2.57-2.01A4.5 4.5 0 018 3.45z" fill="#EA4335" />
      </svg>
    ),
    children: "Continue with Google",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dsbutton")).toBeInTheDocument();
  },
};

export const SubtleLink: StoryObj<typeof DsLink> = {
  render: (args) => <DsLink {...args} />,
  args: {
    variant: "subtle",
    size: "medium",
    children: "Cleaning fee",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
    await userEvent.click(link);
    expect(args.onClick).toHaveBeenCalled();
  },
};

export const SubtleLinkWithIcon: StoryObj<typeof DsLink> = {
  render: (args) => <DsLink {...args} />,
  args: {
    variant: "subtle",
    size: "medium",
    children: "Show more",
    icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  },
};

export const LegalLink: StoryObj<typeof DsLink> = {
  render: (args) => <DsLink {...args} />,
  args: {
    variant: "legal",
    size: "small",
    children: "Terms of Service",
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  },
};
