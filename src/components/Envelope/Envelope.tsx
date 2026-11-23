import { useEffect, useRef, useState } from "react";
import type { ProposalConfig } from "../../types/proposal";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import "./Envelope.css";

interface EnvelopeProps {
  config: ProposalConfig;
  onOpenStart: () => void;
  onOpenComplete: () => void;
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.2 4.6 13a4.45 4.45 0 0 1 0-6.3 4.45 4.45 0 0 1 6.3 0l1.1 1.1 1.1-1.1a4.45 4.45 0 0 1 6.3 0 4.45 4.45 0 0 1 0 6.3L12 20.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Envelope({
  config,
  onOpenStart,
  onOpenComplete,
}: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) {
      return;
    }

    setIsOpening(true);
    onOpenStart();

    timerRef.current = window.setTimeout(
      () => onOpenComplete(),
      prefersReducedMotion ? 650 : 1750,
    );
  };

  return (
    <section
      className={`envelope-stage${isOpening ? " is-opening" : ""}`}
      aria-labelledby="envelope-title"
    >
      <header className="envelope-stage__header">
        <p className="eyebrow">Uma carta para ti</p>
        <h1 className="envelope-stage__name" id="envelope-title">
          {config.recipientName}
        </h1>
      </header>

      <button
        type="button"
        className={`envelope-button${isOpening ? " is-opening" : ""}`}
        onClick={handleOpen}
        disabled={isOpening}
        aria-label={`Abrir a carta para ${config.recipientName}`}
        aria-busy={isOpening}
      >
        <span className="envelope" aria-hidden="true">
          <span className="envelope__back" />

          <span className="envelope__letter">
            <span className="envelope__letter-inner">
              <span className="envelope__letter-eyebrow">Para ti</span>
              <span className="envelope__letter-rule" />
              <span className="envelope__letter-heart">
                <HeartIcon />
              </span>
            </span>
          </span>

          <span className="envelope__front" />
          <span className="envelope__flap" />

          <span className="envelope__seal">
            <HeartIcon />
          </span>
        </span>
      </button>

      <p className="envelope-stage__message" aria-live="polite">
        {isOpening ? "A abrir a carta…" : config.envelopeMessage}
      </p>

      <p className="envelope-stage__hint" aria-hidden="true">
        <span className="envelope-stage__hint-line" />
        {config.envelopeHint}
      </p>
    </section>
  );
}
