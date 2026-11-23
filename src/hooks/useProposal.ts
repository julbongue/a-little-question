import { useCallback, useRef, useState } from "react";
import { proposalConfig } from "../config/proposal";
import type { ProposalStage } from "../types/proposal";

interface UseProposalResult {
  stage: ProposalStage;
  funnyMessage: string | null;
  openEnvelope: () => void;
  acceptProposal: () => void;
  rejectProposal: () => void;
}

/**
 * Controla os três momentos da experiência e a escolha das mensagens
 * divertidas do botão "Não".
 */
export function useProposal(): UseProposalResult {
  const [stage, setStage] = useState<ProposalStage>("envelope");
  const [funnyMessage, setFunnyMessage] = useState<string | null>(null);
  const remainingIndexes = useRef<number[]>([]);
  const lastIndex = useRef(-1);

  const openEnvelope = useCallback(() => {
    setStage((current) => (current === "envelope" ? "proposal" : current));
  }, []);

  const acceptProposal = useCallback(() => {
    setStage("success");
    setFunnyMessage(null);
  }, []);

  const rejectProposal = useCallback(() => {
    const messages = proposalConfig.funnyMessages;

    if (messages.length === 0) {
      return;
    }

    // Sorteia sem repetir a mensagem anterior. Quando todas já foram
    // mostradas, recomeça o ciclo.
    if (remainingIndexes.current.length === 0) {
      remainingIndexes.current = messages
        .map((_, index) => index)
        .filter((index) => index !== lastIndex.current);

      if (remainingIndexes.current.length === 0) {
        remainingIndexes.current = [0];
      }
    }

    const pool = remainingIndexes.current;
    const randomPosition = Math.floor(Math.random() * pool.length);
    const messageIndex = pool.splice(randomPosition, 1)[0];

    if (messageIndex === undefined) {
      return;
    }

    lastIndex.current = messageIndex;
    setFunnyMessage(messages[messageIndex] ?? null);
  }, []);

  return {
    stage,
    funnyMessage,
    openEnvelope,
    acceptProposal,
    rejectProposal,
  };
}
