import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import "./Buttons.css";

interface NoButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  label: string;
}

export const NoButton = forwardRef<HTMLButtonElement, NoButtonProps>(
  function NoButton({ label, className = "", ...props }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        className={`btn btn--no ${className}`.trim()}
        {...props}
      >
        <span className="btn__label">{label}</span>
      </button>
    );
  },
);
