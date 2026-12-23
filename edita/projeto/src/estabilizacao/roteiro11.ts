import type { Caption } from "@remotion/captions";

// Linha do tempo do vídeo 11 da pasta "Autocorreção Estabilização Funcional".
// Vista de PERFIL, igual aos vídeos 1-6, 9 e 10. Mesma base do vídeo 10
// (bastão elevado + inclinação para trás), com um passo a mais: mantendo a
// inclinação, gira o tronco (rotação) -> segura -> desfaz a rotação -> volta
// a endireitar -> abaixa o bastão e volta à posição inicial. Reaproveita
// posicao-inicial.jpg do vídeo 1 e bastao-elevado.jpg do vídeo 3.
//
// 3 áudios. Timings vindos diretamente dos timestamps por palavra que o
// ElevenLabs devolveu na geração (23/12/2026), sem precisar de silencedetect.

type Trecho = [inicio: number, fim: number];

const DURACAO_A1 = 18.808;
const DURACAO_A2 = 44.536;
const DURACAO_A3 = 7.802;

const TRECHOS_A1: Trecho[] = [
  [0, 4.853],
  [5.584, 7.697],
  [8.429, 10.403],
  [12.492, 16.625],
];

const TRECHOS_A2: Trecho[] = [
  [0, 3.204],
  [5.248, 9.555],
  [11.703, 17.624],
  [19.668, 22.976],
  [25.02, 28.537],
  [30.685, 33.739],
  [35.979, 38.94],
  [41.122, 44.536],
];

const TRECHOS_A3: Trecho[] = [
  [0, 1.057],
  [2.125, 7.802],
];

const TEXTOS_A1 = [
  "Exercício de estabilização funcional, com autocorreção da postura e um bastão.",
  "Faça tudo com calma, no seu tempo.",
  "Se sentir dor, pare o exercício.",
  "Sente-se em um banco, com os pés bem apoiados no chão, segurando um bastão.",
];

const TEXTOS_A2 = [
  "Coloque a mão sobre a coxa e apoie o peso nela.",
  "Eleve o bastão para cima, o máximo que conseguir, crescendo a coluna.",
  "Agora, mantendo o braço elevado, incline o tronco para trás, bem devagar, contraindo o abdômen.",
  "Mantendo essa posição, gire o tronco para o lado, bem devagar.",
  "Fique nessa posição por alguns segundos e continue respirando.",
  "Agora, desfaça a rotação, voltando o tronco para o centro.",
  "Volte devagar, endireitando o tronco.",
  "Para terminar, abaixe o bastão e volte para a posição inicial.",
];

const TEXTOS_A3 = ["Pode relaxar.", "Muito bem! Se este exercício te ajudou, inscreva-se no canal para acompanhar os próximos."];

const legenda = (inicio: number, fim: number, text: string): Caption => ({
  text,
  startMs: Math.round(inicio * 1000),
  endMs: Math.round(fim * 1000),
  timestampMs: null,
  confidence: null,
});

export const criarRoteiro11 = () => {
  const A1 = 0.5;
  const A2 = A1 + DURACAO_A1 + 0.42;
  const A3 = A2 + DURACAO_A2 + 0.4;
  const DURACAO = Math.ceil(A3 + DURACAO_A3 + 2.5);

  const f1 = (i: number) => A1 + TRECHOS_A1[i][0];
  const f2 = (i: number) => A2 + TRECHOS_A2[i][0];
  const f3 = (i: number) => A3 + TRECHOS_A3[i][0];

  const etapas = {
    elevaInicio: f2(1), // "Eleve o bastão para cima..."
    inclinaInicio: f2(2), // "Agora, mantendo o braço elevado, incline o tronco para trás..."
    giraInicio: f2(3), // "Mantendo essa posição, gire o tronco para o lado..."
    sustInicio: f2(4), // "Fique nessa posição por alguns segundos..."
    desfazInicio: f2(5), // "Agora, desfaça a rotação..."
    voltaInicio: f2(6), // "Volte devagar, endireitando o tronco."
    retornoInicio: f2(7), // "Para terminar..."
    fimA2: A2 + DURACAO_A2,
  };

  const legendas: Caption[] = [
    ...TEXTOS_A1.map((texto, i) => legenda(f1(i), A1 + TRECHOS_A1[i][1], texto)),
    ...TEXTOS_A2.map((texto, i) => legenda(f2(i), A2 + TRECHOS_A2[i][1], texto)),
    ...TEXTOS_A3.map((texto, i) => legenda(f3(i), A3 + TRECHOS_A3[i][1], texto)),
  ];

  return {
    A1,
    A2,
    A3,
    DURACAO,
    etapas,
    legendas,
    pastaImagens: "esqueleto/estabilizacao11",
    narracao: {
      abertura: "narracao/estabilizacao11/audio1-abertura.mp3",
      exercicio: "narracao/estabilizacao11/audio2-exercicio.mp3",
      encerramento: "narracao/estabilizacao11/audio3-encerramento.mp3",
    },
  };
};

export type Roteiro11 = ReturnType<typeof criarRoteiro11>;
export const DURACAO_ESTABILIZACAO_11 = criarRoteiro11().DURACAO;
