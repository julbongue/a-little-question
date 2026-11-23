import { useCallback, useEffect } from "react";
import { Envelope } from "./components/Envelope/Envelope";
import { Proposal } from "./components/Proposal/Proposal";
import { Celebration } from "./components/Celebration/Celebration";
import { useProposal } from "./hooks/useProposal";
import { useAudio } from "./hooks/useAudio";
import { proposalConfig } from "./config/proposal";
import "./App.css";

function App() {
  const {
    stage,
    funnyMessage,
    openEnvelope,
    acceptProposal,
    rejectProposal,
  } = useProposal();
  const audio = useAudio(proposalConfig.music);
  const { play: playMusic } = audio;

  const handleEnvelopeStart = useCallback(() => {
    // O clique no envelope é uma interação do utilizador, por isso é o
    // momento certo para pedir ao browser para tocar música.
    playMusic();
  }, [playMusic]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage]);

  return (
    <div className="app">
      <div className="app__ambience" aria-hidden="true" />

      <main className="app__stage">
        {stage === "envelope" && (
          <Envelope
            config={proposalConfig}
            onOpenStart={handleEnvelopeStart}
            onOpenComplete={openEnvelope}
          />
        )}

        {stage === "proposal" && (
          <Proposal
            config={proposalConfig}
            funnyMessage={funnyMessage}
            onAccept={acceptProposal}
            onReject={rejectProposal}
          />
        )}

        {stage === "success" && (
          <Celebration config={proposalConfig} audio={audio} />
        )}
      </main>
    </div>
  );
}

export default App;
