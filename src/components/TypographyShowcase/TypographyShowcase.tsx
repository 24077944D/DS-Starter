import { forwardRef } from "react";
import type { CSSProperties, ReactNode, Ref } from "react";
import "./TypographyShowcase.css";

interface TextStyleDef {
  name: string;
  label: string;
  fontSize: string;
  fontWeight: string;
  lineHeight?: string;
  textDecoration?: string;
  sampleText: string;
}

interface TextStyleGroup {
  category: string;
  styles: TextStyleDef[];
}

const STYLE_GROUPS: TextStyleGroup[] = [
  {
    category: "Header",
    styles: [
      {
        name: "header-22pt-regular",
        label: "22pt Regular",
        fontSize: "var(--text-type-header-22pt-regular)",
        fontWeight: "var(--font-weight-type-header-22pt-regular)",
        sampleText: "Header",
      },
      {
        name: "header-22pt-semibold",
        label: "22pt Semibold",
        fontSize: "var(--text-type-header-22pt-semibold)",
        fontWeight: "var(--font-weight-type-header-22pt-semibold)",
        sampleText: "Header",
      },
    ],
  },
  {
    category: "Body Copy",
    styles: [
      {
        name: "body-18pt-regular",
        label: "18pt Regular",
        fontSize: "var(--text-type-body-copy-18pt-regular)",
        fontWeight: "var(--font-weight-type-body-copy-18pt-regular)",
        lineHeight: "24px",
        sampleText: "Body Text",
      },
      {
        name: "body-18pt-medium",
        label: "18pt Medium",
        fontSize: "var(--text-type-body-copy-18pt-medium)",
        fontWeight: "var(--font-weight-type-body-copy-18pt-medium)",
        lineHeight: "24px",
        sampleText: "Body Text",
      },
      {
        name: "body-18pt-semibold",
        label: "18pt Semibold",
        fontSize: "var(--text-type-body-copy-18pt-semibold)",
        fontWeight: "var(--font-weight-type-body-copy-18pt-semibold)",
        sampleText: "Body Text",
      },
      {
        name: "body-16pt-regular",
        label: "16pt Regular",
        fontSize: "var(--text-type-body-copy-16pt-regular)",
        fontWeight: "var(--font-weight-type-body-copy-16pt-regular)",
        sampleText: "Body Text",
      },
      {
        name: "body-16pt-semibold",
        label: "16pt Semibold",
        fontSize: "var(--text-type-body-copy-16pt-semibold)",
        fontWeight: "var(--font-weight-type-body-copy-16pt-semibold)",
        sampleText: "Body Text",
      },
      {
        name: "body-16pt-regular-underlined",
        label: "16pt Regular Underlined",
        fontSize: "var(--text-type-body-copy-16pt-regular-underlined)",
        fontWeight: "var(--font-weight-type-body-copy-16pt-regular-underlined)",
        textDecoration: "underline",
        sampleText: "Body Text",
      },
      {
        name: "body-14pt-regular",
        label: "14pt Regular",
        fontSize: "var(--text-type-body-copy-14pt-regular)",
        fontWeight: "var(--font-weight-type-body-copy-14pt-regular)",
        sampleText: "Body Text",
      },
      {
        name: "body-14pt-semibold",
        label: "14pt Semibold",
        fontSize: "var(--text-type-body-copy-14pt-semibold)",
        fontWeight: "var(--font-weight-type-body-copy-14pt-semibold)",
        sampleText: "Body Text",
      },
      {
        name: "body-13pt-regular",
        label: "13pt Regular",
        fontSize: "var(--text-type-body-copy-13pt-regular)",
        fontWeight: "var(--font-weight-type-body-copy-13pt-regular)",
        sampleText: "Body Text",
      },
      {
        name: "body-13pt-semibold",
        label: "13pt Semibold",
        fontSize: "var(--text-type-body-copy-13pt-semibold)",
        fontWeight: "var(--font-weight-type-body-copy-13pt-semibold)",
        sampleText: "Body Text",
      },
      {
        name: "body-12pt-regular",
        label: "12pt Regular",
        fontSize: "var(--text-type-body-copy-12pt-regular)",
        fontWeight: "var(--font-weight-type-body-copy-12pt-regular)",
        sampleText: "Body Text",
      },
      {
        name: "body-12pt-semibold",
        label: "12pt Semibold",
        fontSize: "var(--text-type-body-copy-12pt-semibold)",
        fontWeight: "var(--font-weight-type-body-copy-12pt-semibold)",
        sampleText: "Body Text",
      },
      {
        name: "body-12pt-semibold-underlined",
        label: "12pt Semibold Underlined",
        fontSize: "var(--text-type-body-copy-12pt-semibold-underlined)",
        fontWeight: "var(--font-weight-type-body-copy-12pt-semibold-underlined)",
        textDecoration: "underline",
        sampleText: "Body Text",
      },
    ],
  },
  {
    category: "Micro Text",
    styles: [
      {
        name: "micro-10pt-semibold",
        label: "10pt Semibold",
        fontSize: "var(--text-type-mirco-text-10pt-semibold)",
        fontWeight: "var(--font-weight-type-mirco-text-10pt-semibold)",
        sampleText: "Micro Text",
      },
    ],
  },
];

export interface TypographyShowcaseProps {
  children?: ReactNode;
}

export const TypographyShowcase = forwardRef<HTMLDivElement, TypographyShowcaseProps>(
  function TypographyShowcase({ children }, ref) {
  return (
    <div className="ds-typography-showcase" data-testid="ds-typography-showcase" ref={ref as Ref<HTMLDivElement>}>
      {STYLE_GROUPS.map((group) => (
        <div key={group.category} className="ds-typography-showcase__group">
          <h3 className="ds-typography-showcase__group-title">{group.category}</h3>
          {group.styles.map((style) => {
            const cssStyle: CSSProperties = {
              fontFamily: "var(--font-sans)",
              fontSize: style.fontSize,
              fontWeight: style.fontWeight,
              lineHeight: style.lineHeight,
              textDecoration: style.textDecoration,
              color: "var(--color-text)",
            };
            return (
              <div key={style.name} className="ds-typography-showcase__item">
                <span className="ds-typography-showcase__label">{style.label}</span>
                <p className="ds-typography-showcase__text" style={cssStyle}>
                  {children ?? style.sampleText}
                </p>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
});
