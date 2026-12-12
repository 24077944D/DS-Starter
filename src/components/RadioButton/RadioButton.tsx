import { forwardRef, useId, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./RadioButton.css";

export type RadioButtonSize = "s" | "l";
export type RadioButtonOrientation = "horizontal" | "vertical";

export interface RadioButtonOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  size?: RadioButtonSize;
  orientation?: RadioButtonOrientation;
  label?: string;
  items?: RadioButtonOption[];
  selected?: string;
  defaultSelected?: string;
  onSelectedChange?: (value: string) => void;
  children?: ReactNode;
}

export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(function RadioButton(
  { size = "l", orientation = "horizontal", label, items, selected, defaultSelected, onSelectedChange, className, children, id: idProp, name: nameProp, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const [inner, setInner] = useState(defaultSelected ?? "");
  const current = selected ?? inner;

  if (items) {
    const name = nameProp ?? autoId;
    const choose = (value: string) => {
      if (selected === undefined) setInner(value);
      onSelectedChange?.(value);
    };
    const classes = ["ds-radiobutton", `ds-radiobutton--${size}`, "ds-radiobutton--group", `ds-radiobutton--${orientation}`, className]
      .filter(Boolean)
      .join(" ");
    return (
      <fieldset className={classes} data-testid="ds-radiobutton" disabled={disabled}>
        {label ? <legend className="ds-radiobutton__legend">{label}</legend> : null}
        <div className="ds-radiobutton__options">
          {items.map((item, i) => {
            const id = `${autoId}-${i}`;
            return (
              <span key={item.value} className="ds-radiobutton__option">
                <input
                  {...rest}
                  ref={i === 0 ? ref : undefined}
                  id={id}
                  type="radio"
                  name={name}
                  value={item.value}
                  className="ds-radiobutton__input"
                  checked={current === item.value}
                  disabled={item.disabled}
                  onChange={() => choose(item.value)}
                />
                <label className="ds-radiobutton__label" htmlFor={id}>
                  <span className="ds-radiobutton__indicator" />
                  <span className="ds-radiobutton__text">
                    <span className="ds-radiobutton__title">{item.label}</span>
                    {item.description ? (
                      <span className="ds-radiobutton__desc">{item.description}</span>
                    ) : null}
                  </span>
                </label>
              </span>
            );
          })}
        </div>
        {children}
      </fieldset>
    );
  }

  const id = idProp ?? autoId;
  const text = label ?? children;
  const classes = ["ds-radiobutton", `ds-radiobutton--${size}`, `ds-radiobutton--${orientation}`, className].filter(Boolean).join(" ");
  return (
    <span className={classes} data-testid="ds-radiobutton">
      <input ref={ref} id={id} type="radio" name={nameProp} className="ds-radiobutton__input" disabled={disabled} {...rest} />
      <label className="ds-radiobutton__label" htmlFor={id}>
        <span className="ds-radiobutton__indicator" />
        {text ? <span className="ds-radiobutton__text">{text}</span> : null}
      </label>
    </span>
  );
});
