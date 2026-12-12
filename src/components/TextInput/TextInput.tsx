import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./TextInput.css";

export type TextInputSize = "sm" | "md" | "lg";

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: TextInputSize;
  invalid?: boolean;
  helperText?: string;
  label?: string;
  startIcon?: ReactNode;
  children?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { size = "md", invalid = false, helperText, label, startIcon, className, children, id: idProp, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helpId = `${id}-help`;
  const classes = [
    "ds-textinput",
    `ds-textinput--${size}`,
    invalid && "ds-textinput--invalid",
    className,
  ].filter(Boolean).join(" ");
  const described = [describedBy, helperText ? helpId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={classes} data-testid="ds-textinput">
      {label ? (
        <label className="ds-textinput__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="ds-textinput__wrapper">
        {startIcon ? (
          <span className="ds-textinput__icon" aria-hidden="true">
            {startIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          id={id}
          className="ds-textinput__field"
          aria-invalid={invalid || undefined}
          aria-describedby={described}
          {...rest}
        />
      </div>
      {helperText ? (
        <span id={helpId} className="ds-textinput__help">
          {helperText}
        </span>
      ) : null}
      {children}
    </div>
  );
});
