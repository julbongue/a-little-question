import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import "./Buttons.css";

interface YesButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  label: string;
}

function HeartIcon() {
  return (
    <svg
      className="btn__icon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 20.2 4.6 13a4.45 4.45 0 0 1 0-6.3 4.45 4.45 0 0 1 6.3 0l1.1 1.1 1.1-1.1a4.45 4.45 0 0 1 6.3 0 4.45 4.45 0 0 1 0 6.3L12 20.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export const YesButton = forwardRef<HTMLButtonElement, YesButtonProps>(
  function YesButton({ label, className = "", ...props }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        className={`btn btn--yes ${className}`.trim()}
        {...props}
      >
        <span className="btn__label">{label}</span>
        <HeartIcon />
      </button>
    );
  },
);
