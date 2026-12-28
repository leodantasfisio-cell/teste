import type { Caption } from "@remotion/captions";

// Linha do tempo do vídeo 13 da pasta "Autocorreção Estabilização Funcional".
// Vista DE COSTAS, igual aos vídeos 7 e 8. Abre sentada de lado (reaproveita
// posicao-inicial-lado.jpg do vídeo 7) e corta para a vista de costas quando
// começa a instrução. Mão nas costas (ápice da curva) + outro braço estendido
// para o lado (abdução) -> segura alguns segundos -> solta o braço e a mão,
// volta para a posição inicial.
//
// 3 áudios. Timings vindos diretamente dos timestamps por palavra que o
// ElevenLabs devolveu na geração (28/12/2026), sem precisar de silencedetect.

type Trecho = [inicio: number, fim: number];

const DURACAO_A1 = 17.183;
const DURACAO_A2 = 23.638;
const DURACAO_A3 = 7.384;

const TRECHOS_A1: Trecho[] = [
  [0, 4.087],
  [4.725, 6.803],
  [7.21, 9.23],
  [11.54, 14.838],
];

const TRECHOS_A2: Trecho[] = [
  [0, 3.065],
  [5.155, 9.207],
  [11.25, 14.919],
  [16.962, 23.638],
];

const TRECHOS_A3: Trecho[] = [
  [0, 1.057],
  [2.125, 7.384],
];

const TEXTOS_A1 = [
  "Exercício de estabilização funcional, com autocorreção da postura.",
  "Faça tudo com calma, no seu tempo.",
  "Se sentir dor, pare o exercício.",
  "Sente-se em um banco, com os pés bem apoiados no chão.",
];

const TEXTOS_A2 = [
  "Apoie uma das mãos nas costas, no ápice da curva.",
  "Com o outro braço, abra para o lado, na altura do ombro.",
  "Fique nessa posição por alguns segundos e continue respirando.",
  "Para terminar, volte o braço para o lado do corpo, solte a mão das costas e volte para a posição inicial.",
];

const TEXTOS_A3 = ["Pode relaxar.", "Muito bem! Se este exercício te ajudou, inscreva-se no canal para acompanhar os próximos."];

const legenda = (inicio: number, fim: number, text: string): Caption => ({
  text,
  startMs: Math.round(inicio * 1000),
  endMs: Math.round(fim * 1000),
  timestampMs: null,
  confidence: null,
});

export const criarRoteiro13 = () => {
  const A1 = 0.5;
  const A2 = A1 + DURACAO_A1 + 0.42;
  const A3 = A2 + DURACAO_A2 + 0.4;
  const DURACAO = Math.ceil(A3 + DURACAO_A3 + 2.5);

  const f1 = (i: number) => A1 + TRECHOS_A1[i][0];
  const f2 = (i: number) => A2 + TRECHOS_A2[i][0];
  const f3 = (i: number) => A3 + TRECHOS_A3[i][0];

  const etapas = {
    abreInicio: f2(0), // "Apoie uma das mãos nas costas..."
    sustInicio: f2(2), // "Fique nessa posição por alguns segundos..."
    retornoInicio: f2(3), // "Para terminar..."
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
    pastaImagens: "esqueleto/estabilizacao13",
    narracao: {
      abertura: "narracao/estabilizacao13/audio1-abertura.mp3",
      exercicio: "narracao/estabilizacao13/audio2-exercicio.mp3",
      encerramento: "narracao/estabilizacao13/audio3-encerramento.mp3",
    },
  };
};

export type Roteiro13 = ReturnType<typeof criarRoteiro13>;
export const DURACAO_ESTABILIZACAO_13 = criarRoteiro13().DURACAO;
