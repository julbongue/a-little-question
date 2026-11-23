# A Little Question

Uma experiência romântica e interativa, feita para fazer uma pequena pergunta
com muito carinho. O visitante abre um envelope, lê a pergunta e escolhe entre
**Sim** e um **Não** que foge. O **Sim** dá início à celebração.

## Como personalizar

Quase tudo o que é pessoal está em `src/config/proposal.ts`:

- nome de quem recebe a carta;
- nome de quem envia;
- pergunta, mensagem do envelope e textos do ecrã final;
- mensagens divertidas do botão **Não**;
- fotografias e música.

### Fotografias

Substitui os ficheiros em `public/images/` por fotografias vossas (`.jpg`,
`.png` ou `.webp`) e atualiza os caminhos e textos alternativos em
`src/config/proposal.ts`. A galeria adapta-se ao número de fotografias e esconde
automaticamente imagens que não consigam ser carregadas.

### Música

O projeto inclui uma faixa ambiente instrumental de exemplo em
`public/audio/background-music.wav`. Podes substituí-la por um `.mp3`, `.ogg`,
`.m4a` ou `.wav` e atualizar `music` na configuração.

A música só começa depois de o visitante abrir o envelope. Se o browser bloquear
a reprodução, os controlos no ecrã final permitem iniciá-la manualmente. Se o
ficheiro não existir, o leitor mostra “Música indisponível” sem interromper a
experiência.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Validação

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Estrutura

```text
src/
├── components/
│   ├── Envelope/       # envelope e transição de abertura
│   ├── Proposal/       # pergunta, botões e mensagens
│   ├── Buttons/        # botões Sim/Não
│   ├── Gallery/        # galeria responsiva
│   ├── MusicPlayer/    # controlos de áudio
│   └── Celebration/    # ecrã final, confetes e decoração
├── config/proposal.ts  # personalização centralizada
├── hooks/
│   ├── useProposal.ts  # máquina de estados e mensagens
│   ├── useButtonEscape.ts
│   ├── useAudio.ts
│   └── usePrefersReducedMotion.ts
├── styles/             # variáveis, base e animações
├── types/proposal.ts
├── App.tsx
└── main.tsx
```

## Notas de experiência

- Layout mobile-first, testado entre 320 px e 1440 px.
- O botão **Não** foge do cursor no computador e do toque no telemóvel, sem
  nunca sair do cartão nem tapar o botão **Sim**.
- Teclado: o **Não** continua alcançável com `Tab` e mostra sempre uma mensagem
  divertida; nunca aceita a resposta.
- `prefers-reduced-motion` desactiva confetes, corações flutuantes e transições
  longas, mantendo toda a experiência utilizável.
- Sem backend, base de dados, autenticação ou APIs externas.
