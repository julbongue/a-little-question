import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { ProposalConfig } from "../../types/proposal";
import { useButtonEscape } from "../../hooks/useButtonEscape";
import { YesButton } from "../Buttons/YesButton";
import { NoButton } from "../Buttons/NoButton";
import "./Proposal.css";

interface ProposalProps {
  config: ProposalConfig;
  funnyMessage: string | null;
  onAccept: () => void;
  onReject: () => void;
}

export function Proposal({
  config,
  funnyMessage,
  onAccept,
  onReject,
}: ProposalProps) {
  const playgroundRef = useRef<HTMLDivElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const { position } = useButtonEscape({
    containerRef: playgroundRef,
    buttonRef: noButtonRef,
    avoidRef: yesButtonRef,
    onEscape: onReject,
  });

  const noButtonStyle: CSSProperties | undefined = position
    ? { left: `${position.x}px`, top: `${position.y}px` }
    : undefined;

  return (
    <section className="proposal-stage" aria-labelledby="proposal-question">
      <div className="proposal-card">
        <p className="eyebrow">Uma pergunta simples</p>

        <h1
          className="proposal-card__question"
          id="proposal-question"
          ref={headingRef}
          tabIndex={-1}
        >
          {config.question}
        </h1>

        <p className="proposal-card__lede">
          Sem pressa. Só tu e o teu coração.
        </p>

        <div className="proposal__playground" ref={playgroundRef}>
          <span className="proposal__glow" aria-hidden="true" />

          <YesButton
            ref={yesButtonRef}
            className="proposal__yes"
            label={config.yesLabel}
            onClick={onAccept}
          />

          <NoButton
            ref={noButtonRef}
            className="proposal__no"
            label={config.noLabel}
            onClick={onReject}
            style={noButtonStyle}
            aria-describedby="no-button-hint"
          />
        </div>

        <p className="proposal__message" role="status" aria-live="polite">
          <span
            className="proposal__message-text"
            key={funnyMessage ?? "initial"}
          >
            {funnyMessage ?? "Escolhe com o coração."}
          </span>
        </p>

        <span className="sr-only" id="no-button-hint">
          Este botão foge quando tentas escolhê-lo.
        </span>
      </div>

      <p className="proposal-stage__signature">
        De {config.senderName}, com carinho.
      </p>
    </section>
  );
}
