export type ProposalStage = "envelope" | "proposal" | "success";

export interface GalleryImage {
  /** Path relative to the public folder, e.g. "/images/photo-01.svg". */
  src: string;
  alt: string;
}

export interface ProposalConfig {
  recipientName: string;
  senderName: string;
  question: string;
  envelopeMessage: string;
  envelopeHint: string;
  yesLabel: string;
  noLabel: string;
  successTitle: string;
  successMessage: string;
  successSignature: string;
  funnyMessages: readonly string[];
  images: readonly GalleryImage[];
  music: string;
}
