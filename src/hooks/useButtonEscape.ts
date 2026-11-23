import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export interface EscapePosition {
  /** Horizontal center of the button, relative to the playground. */
  x: number;
  /** Vertical center of the button, relative to the playground. */
  y: number;
}

interface UseButtonEscapeOptions {
  containerRef: RefObject<HTMLElement | null>;
  buttonRef: RefObject<HTMLElement | null>;
  avoidRef?: RefObject<HTMLElement | null>;
  onEscape?: () => void;
  disabled?: boolean;
}

interface UseButtonEscapeResult {
  position: EscapePosition | null;
}

interface Point {
  x: number;
  y: number;
}

interface RectLike {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const EDGE_PADDING = 10;
const AVOID_GAP = 14;
const PROXIMITY_RADIUS = 74;
const ESCAPE_COOLDOWN = 340;
const RANDOM_ATTEMPTS = 34;

function overlaps(
  x: number,
  y: number,
  width: number,
  height: number,
  rect: RectLike,
): boolean {
  const left = x - width / 2;
  const top = y - height / 2;

  return (
    left < rect.right &&
    left + width > rect.left &&
    top < rect.bottom &&
    top + height > rect.top
  );
}

/**
 * Faz o botão "Não" fugir do cursor e do toque, mantendo-o dentro do
 * contentor e longe do botão "Sim".
 */
export function useButtonEscape({
  containerRef,
  buttonRef,
  avoidRef,
  onEscape,
  disabled = false,
}: UseButtonEscapeOptions): UseButtonEscapeResult {
  const [position, setPosition] = useState<EscapePosition | null>(null);
  const cooldownUntil = useRef(0);
  const suppressClickUntil = useRef(0);
  const onEscapeRef = useRef(onEscape);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    onEscapeRef.current = onEscape;
  }, [onEscape]);

  const moveButton = useCallback(
    (pointer: Point) => {
      if (disabled) {
        return;
      }

      const container = containerRef.current;
      const button = buttonRef.current;

      if (!container || !button) {
        return;
      }

      const now = performance.now();

      if (now < cooldownUntil.current) {
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      const width = buttonRect.width;
      const height = buttonRect.height;

      if (width === 0 || height === 0) {
        return;
      }

      const minX = EDGE_PADDING + width / 2;
      const maxX = containerRect.width - EDGE_PADDING - width / 2;
      const minY = EDGE_PADDING + height / 2;
      const maxY = containerRect.height - EDGE_PADDING - height / 2;

      if (maxX <= minX || maxY <= minY) {
        return;
      }

      const avoidElement = avoidRef?.current;
      let avoidRect: RectLike | null = null;

      if (avoidElement) {
        const rect = avoidElement.getBoundingClientRect();
        avoidRect = {
          left: rect.left - containerRect.left - AVOID_GAP,
          top: rect.top - containerRect.top - AVOID_GAP,
          right: rect.right - containerRect.left + AVOID_GAP,
          bottom: rect.bottom - containerRect.top + AVOID_GAP,
        };
      }

      const currentX = buttonRect.left - containerRect.left + width / 2;
      const currentY = buttonRect.top - containerRect.top + height / 2;
      let best: { x: number; y: number; score: number } | null = null;

      for (let attempt = 0; attempt < RANDOM_ATTEMPTS; attempt += 1) {
        const x = minX + Math.random() * (maxX - minX);
        const y = minY + Math.random() * (maxY - minY);

        if (avoidRect && overlaps(x, y, width, height, avoidRect)) {
          continue;
        }

        const travel = Math.hypot(x - currentX, y - currentY);

        if (travel < Math.min(52, Math.max(width, height))) {
          continue;
        }

        const distanceFromPointer = Math.hypot(
          containerRect.left + x - pointer.x,
          containerRect.top + y - pointer.y,
        );

        // Prefere um destino longe do dedo/cursor, mas não demasiado
        // longe do sítio anterior — o movimento deve parecer natural.
        const score =
          distanceFromPointer +
          Math.min(travel, 170) * 0.4 +
          Math.random() * 28;

        if (!best || score > best.score) {
          best = { x, y, score };
        }
      }

      if (!best) {
        const corners: Point[] = [
          { x: minX, y: minY },
          { x: maxX, y: minY },
          { x: minX, y: maxY },
          { x: maxX, y: maxY },
        ];

        for (const corner of corners) {
          if (
            avoidRect &&
            overlaps(corner.x, corner.y, width, height, avoidRect)
          ) {
            continue;
          }

          const score = Math.hypot(
            containerRect.left + corner.x - pointer.x,
            containerRect.top + corner.y - pointer.y,
          );

          if (!best || score > best.score) {
            best = { x: corner.x, y: corner.y, score };
          }
        }
      }

      if (!best) {
        return;
      }

      cooldownUntil.current = now + ESCAPE_COOLDOWN;
      setPosition({ x: best.x, y: best.y });
      onEscapeRef.current?.();
    },
    [avoidRef, buttonRef, containerRef, disabled],
  );

  useEffect(() => {
    if (disabled) {
      return;
    }

    const container = containerRef.current;
    const button = buttonRef.current;

    if (!container || !button) {
      return;
    }

    const hasPointerEvents = "PointerEvent" in window;
    let animationFrame = 0;
    let latestPoint: Point | null = null;
    let lastPointerType = "mouse";

    const evaluateProximity = () => {
      animationFrame = 0;

      if (!latestPoint) {
        return;
      }

      const rect = button.getBoundingClientRect();
      const horizontalGap = Math.max(
        rect.left - latestPoint.x,
        0,
        latestPoint.x - rect.right,
      );
      const verticalGap = Math.max(
        rect.top - latestPoint.y,
        0,
        latestPoint.y - rect.bottom,
      );

      if (Math.hypot(horizontalGap, verticalGap) <= PROXIMITY_RADIUS) {
        moveButton(latestPoint);
      }
    };

    const handlePointerMove = (event: Event) => {
      lastPointerType =
        "PointerEvent" in window && event instanceof PointerEvent
          ? event.pointerType
          : "mouse";

      // O toque é tratado em pointerdown; movimento de dedo não é hover.
      if (
        lastPointerType === "touch" ||
        (prefersReducedMotion && lastPointerType !== "pen")
      ) {
        return;
      }

      const mouseEvent = event as MouseEvent;
      latestPoint = { x: mouseEvent.clientX, y: mouseEvent.clientY };

      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(evaluateProximity);
      }
    };

    const handlePress = (event: Event) => {
      if (!(event instanceof PointerEvent)) {
        return;
      }

      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      if (prefersReducedMotion && event.pointerType === "mouse") {
        return;
      }

      const now = performance.now();
      const canEscape = now >= cooldownUntil.current;

      if (event.pointerType !== "mouse") {
        // Impede o clique acidental no telemóvel. O botão nunca aceita
        // "Não"; apenas mostra uma mensagem divertida.
        event.preventDefault();
        suppressClickUntil.current = now + 650;
      } else if (canEscape) {
        // No computador, o botão foge já no pointerdown. O clique que se
        // seguiria é anulado para não mostrar duas mensagens.
        suppressClickUntil.current = now + 650;
      }

      moveButton({ x: event.clientX, y: event.clientY });
    };

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];

      if (!touch) {
        return;
      }

      event.preventDefault();
      suppressClickUntil.current = performance.now() + 650;
      moveButton({ x: touch.clientX, y: touch.clientY });
    };

    const handleClick = (event: MouseEvent) => {
      // event.detail === 0 significa activação por teclado; essa deve
      // continuar a mostrar uma mensagem normalmente.
      if (
        event.detail > 0 &&
        performance.now() < suppressClickUntil.current
      ) {
        event.preventDefault();
        event.stopPropagation();
        suppressClickUntil.current = 0;
      }
    };

    const handleResize = () => {
      // Volta à posição inicial para nunca ficar fora do ecrã.
      cooldownUntil.current = 0;
      setPosition(null);
    };

    container.addEventListener(
      hasPointerEvents ? "pointermove" : "mousemove",
      handlePointerMove,
      { passive: true },
    );
    button.addEventListener("pointerdown", handlePress);

    if (!hasPointerEvents) {
      button.addEventListener("touchstart", handleTouchStart, {
        passive: false,
      });
    }

    button.addEventListener("click", handleClick, true);
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }

      container.removeEventListener(
        hasPointerEvents ? "pointermove" : "mousemove",
        handlePointerMove,
      );
      button.removeEventListener("pointerdown", handlePress);
      button.removeEventListener("touchstart", handleTouchStart);
      button.removeEventListener("click", handleClick, true);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [
    buttonRef,
    containerRef,
    disabled,
    moveButton,
    prefersReducedMotion,
  ]);

  return { position };
}
