import { createRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { TypographyShowcase } from "./TypographyShowcase";

const rootRef = createRef<HTMLDivElement>();

const meta = {
  title: "Components/TypographyShowcase",
  component: TypographyShowcase,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => (
    <div style={{ background: "var(--color-bg)", padding: "calc(var(--spacing) * 4)" }}>
      <Story />
    </div>
  )],
} satisfies Meta<typeof TypographyShowcase>;
export default meta;
type Story = StoryObj<typeof meta>;

const EXPECTED_STYLES = [
  { label: "22pt Regular", size: "22px", weight: "400" },
  { label: "22pt Semibold", size: "22px", weight: "590" },
  { label: "18pt Regular", size: "18px", weight: "400" },
  { label: "18pt Medium", size: "18px", weight: "510" },
  { label: "18pt Semibold", size: "18px", weight: "590" },
  { label: "16pt Regular", size: "16px", weight: "400" },
  { label: "16pt Semibold", size: "16px", weight: "590" },
  { label: "16pt Regular Underlined", size: "16px", weight: "400" },
  { label: "14pt Regular", size: "14px", weight: "400" },
  { label: "14pt Semibold", size: "14px", weight: "590" },
  { label: "13pt Regular", size: "13px", weight: "400" },
  { label: "13pt Semibold", size: "13px", weight: "590" },
  { label: "12pt Regular", size: "12px", weight: "400" },
  { label: "12pt Semibold", size: "12px", weight: "590" },
  { label: "12pt Semibold Underlined", size: "12px", weight: "590" },
  { label: "10pt Semibold", size: "10px", weight: "590" },
];

export const Default: Story = {
  render: (args) => <TypographyShowcase {...args} ref={rootRef} />,
  play: async ({ canvasElement }) => {
    const root = within(canvasElement).getByTestId("ds-typography-showcase");
    expect(root).toBeTruthy();
    expect(rootRef.current).toBe(root);

    const items = root.querySelectorAll(".ds-typography-showcase__item");
    expect(items.length).toBe(16);

    const labels = root.querySelectorAll(".ds-typography-showcase__label");
    expect(labels.length).toBe(16);

    const groups = root.querySelectorAll(".ds-typography-showcase__group");
    expect(groups.length).toBe(3);

    const groupTitles = root.querySelectorAll(".ds-typography-showcase__group-title");
    expect(groupTitles[0]?.textContent).toBe("Header");
    expect(groupTitles[1]?.textContent).toBe("Body Copy");
    expect(groupTitles[2]?.textContent).toBe("Micro Text");
  },
};

export const CustomText: Story = {
  args: { children: "Custom sample text" },
  play: async ({ canvasElement }) => {
    const root = within(canvasElement).getByTestId("ds-typography-showcase");
    const texts = root.querySelectorAll(".ds-typography-showcase__text");
    expect(texts.length).toBe(16);
    for (const text of texts) {
      expect(text.textContent).toBe("Custom sample text");
    }
  },
};

export const TokenVerification: Story = {
  parameters: { controls: { disable: true } },
  render: () => <TypographyShowcase ref={rootRef} />,
  play: async ({ canvasElement }) => {
    const root = within(canvasElement).getByTestId("ds-typography-showcase");
    const items = root.querySelectorAll(".ds-typography-showcase__item");
    const doc = canvasElement.ownerDocument;

    for (let i = 0; i < EXPECTED_STYLES.length; i++) {
      const item = items[i];
      const expected = EXPECTED_STYLES[i]!;
      const textEl = item?.querySelector(".ds-typography-showcase__text") as HTMLElement;
      expect(textEl).toBeTruthy();

      const computed = doc.defaultView!.getComputedStyle(textEl);
      expect(computed.fontSize).toBe(expected.size);
      expect(computed.fontWeight).toBe(expected.weight);

      const label = item?.querySelector(".ds-typography-showcase__label");
      expect(label?.textContent?.trim()).toBe(expected.label);
    }

    const underlinedItems = root.querySelectorAll("[style*='underline']");
    const underlinedByStyle = Array.from(root.querySelectorAll(".ds-typography-showcase__text"))
      .filter((el) => doc.defaultView!.getComputedStyle(el).textDecorationLine.includes("underline"));
    expect(underlinedByStyle.length).toBe(2);
  },
};
