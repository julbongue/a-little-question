import type { ProposalConfig } from "../types/proposal";

/**
 * Personaliza aqui toda a experiência.
 * Substitui os nomes, as fotografias e a música antes de partilhar o site.
 */
export const proposalConfig: ProposalConfig = {
  // Personalização principal
  recipientName: "Josie", //Nome da pessoa
  senderName: "Rodrigo",
  question: "Queres namorar comigo?",
  envelopeMessage: "Tens uma carta especial.",
  envelopeHint: "Clica no envelope para a abrir",
  yesLabel: "Sim",
  noLabel: "Não",

  // Ecrã final
  successTitle: "Sabia que dirias sim.",
  successMessage:
    "Obrigado por fazeres parte dos meus dias. Esta é apenas a primeira página da nossa história — e mal posso esperar por escrever o resto contigo. \nEmbaixo estão as fotos que ainda não tiramos.",
  successSignature: "Com todo o meu carinho,",

  // Mensagens mostradas quando se tenta escolher "Não".
  // São escolhidas por sorteio, sem repetições seguidas.
  funnyMessages: [
    "Tens mesmo a certeza? 🥺",
    "Hmm... acho que carregaste no botão errado.",
    "Não aceito essa resposta tão facilmente.",
    "Podes tentar outra vez... 😌",
    "O botão está a ficar tímido!",
    "Até ele sabe qual é a resposta certa.",
    "Olha que este botão foge depressa.",
    "Isso não conta como resposta. 💭",
  ],

  // Fotografias em public/images/
  // Substitui estes ficheiros por fotografias vossas e atualiza os caminhos.
  images: [
    {
      src: "/images/photo-01.svg",
      alt: "Fotografia de exemplo 1 — substitui por uma fotografia vossa.",
    },
    {
      src: "/images/photo-02.svg",
      alt: "Fotografia de exemplo 2 — substitui por uma fotografia vossa.",
    },
    {
      src: "/images/photo-03.svg",
      alt: "Fotografia de exemplo 3 — substitui por uma fotografia vossa.",
    },
    {
      src: "/images/photo-04.svg",
      alt: "Fotografia de exemplo 4 — substitui por uma fotografia vossa.",
    },
  ],

  // Música em public/audio/
  // Podes usar .mp3, .wav, .ogg ou .m4a.
  music: "/audio/background-music.wav",
};
