import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import type { AudioController } from "../../hooks/useAudio";
import type { ProposalConfig } from "../../types/proposal";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { Gallery } from "../Gallery/Gallery";
import { MusicPlayer } from "../MusicPlayer/MusicPlayer";
import "./Celebration.css";

interface CelebrationProps {
  config: ProposalConfig;
  audio: AudioController;
}

const FLOATING_HEARTS = [
  { left: "6%", delay: "-3s", duration: "19s", size: "0.85rem" },
  { left: "18%", delay: "-11s", duration: "23s", size: "1.2rem" },
  { left: "33%", delay: "-7s", duration: "21s", size: "0.7rem" },
  { left: "58%", delay: "-15s", duration: "25s", size: "1rem" },
  { left: "72%", delay: "-5s", duration: "20s", size: "0.78rem" },
  { left: "86%", delay: "-13s", duration: "24s", size: "1.15rem" },
  { left: "94%", delay: "-9s", duration: "22s", size: "0.65rem" },
];

export function Celebration({ config, audio }: CelebrationProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const colors = [
      "#C58D91",
      "#EADDD7",
      "#D9A9A6",
      "#493B3A",
      "#F8F5F0",
    ];

    const firstBurst = window.setTimeout(() => {
      void confetti({
        particleCount: 85,
        spread: 72,
        startVelocity: 38,
        scalar: 0.92,
        ticks: 230,
        origin: { x: 0.5, y: 0.64 },
        colors,
        disableForReducedMotion: true,
      });
    }, 120);

    const sideBursts = window.setTimeout(() => {
      void confetti({
        particleCount: 45,
        angle: 58,
        spread: 52,
        startVelocity: 34,
        scalar: 0.85,
        origin: { x: 0.04, y: 0.78 },
        colors,
        disableForReducedMotion: true,
      });
      void confetti({
        particleCount: 45,
        angle: 122,
        spread: 52,
        startVelocity: 34,
        scalar: 0.85,
        origin: { x: 0.96, y: 0.78 },
        colors,
        disableForReducedMotion: true,
      });
    }, 780);

    const softBurst = window.setTimeout(() => {
      void confetti({
        particleCount: 38,
        spread: 96,
        startVelocity: 24,
        gravity: 0.75,
        scalar: 0.7,
        ticks: 260,
        origin: { x: 0.5, y: 0.3 },
        colors,
        disableForReducedMotion: true,
      });
    }, 1600);

    return () => {
      window.clearTimeout(firstBurst);
      window.clearTimeout(sideBursts);
      window.clearTimeout(softBurst);
      confetti.reset();
    };
  }, [prefersReducedMotion]);

  return (
    <section className="celebration" aria-labelledby="celebration-title">
      <div className="celebration__hearts" aria-hidden="true">
        {FLOATING_HEARTS.map((heart) => (
          <span
            className="celebration__heart"
            key={`${heart.left}-${heart.delay}`}
            style={{
              left: heart.left,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
              fontSize: heart.size,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div className="celebration__inner">
        <header className="celebration__header">
          <p className="eyebrow">Para {config.recipientName}</p>
          <h1
            className="celebration__title"
            id="celebration-title"
            ref={headingRef}
            tabIndex={-1}
          >
            {config.successTitle}
          </h1>
          <div className="celebration__ornament" aria-hidden="true">
            <span />
            <i>♥</i>
            <span />
          </div>
          <p className="celebration__message">{config.successMessage}</p>
          <p className="celebration__signature">
            {config.successSignature}
            <strong>{config.senderName}</strong>
          </p>
        </header>

        <MusicPlayer audio={audio} />

        <Gallery images={config.images} />
      </div>
    </section>
  );
}
